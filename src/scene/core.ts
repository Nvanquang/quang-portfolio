import {
  Scene, Group, OrthographicCamera, WebGLRenderer, TextureLoader, SRGBColorSpace,
  BoxGeometry, PlaneGeometry, BufferGeometry, Float32BufferAttribute, EdgesGeometry,
  Mesh, MeshBasicMaterial, LineSegments, LineBasicMaterial, Color, Vector3,
  Points, PointsMaterial, Raycaster, Vector2, type Intersection, type Material, type Texture,
} from "three";
import { coreSurface } from "./coreSurface";

const sizes = [3.35, 3.48, 3.61, 3.78];
const elevations = [1.62, .54, -.54, -1.62];
const rims = [0xb4e3ca, 0x8aaba1, 0xacae9d, 0xcc845e];

export async function mountCore(host: HTMLElement, current: () => boolean) {
  const textures: Texture[] = [];
  const loaded = await Promise.allSettled(sizes.map(async (_, index) => {
    const texture = await new TextureLoader().loadAsync(`/core/board-${index}.svg`);
    texture.colorSpace = SRGBColorSpace;
    textures[index] = texture;
  }));
  if (!current() || loaded.some(result => result.status === "rejected")) {
    textures.forEach(t => t.dispose());
    return;
  }
  let renderer: WebGLRenderer;
  try { renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" }); }
  catch { textures.forEach(t => t.dispose()); return; }

  const scene = new Scene();
  const model = new Group();
  scene.add(model);
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 50);
  const horizontal = Math.sqrt(1 - .455 ** 2);
  camera.position.set(.6 * horizontal, .455, .8 * horizontal).multiplyScalar(12);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const coatings = textures.map((texture,i) => coreSurface(texture, rims[i]));
  const surfaces: Mesh<PlaneGeometry, MeshBasicMaterial>[] = [];
  const boards = sizes.map((width, i) => {
    const group = new Group();
    const depth = .14;
    const slab = new Mesh(new BoxGeometry(width, depth, width), new MeshBasicMaterial({
      color: new Color(i === 3 ? "#69513e" : "#39443e"), vertexColors: true,
    }));
    // Shade opposite faces independently, as on a printed technical plate.
    const normals = slab.geometry.getAttribute("normal");
    const colors: number[] = [];
    for (let n = 0; n < normals.count; n++) {
      const value = normals.getX(n) === 1 ? .78 : .54;
      colors.push(value, value, value);
    }
    slab.geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    slab.position.y = -depth/2;
    group.add(slab);
    const rim = new LineSegments(new EdgesGeometry(slab.geometry), new LineBasicMaterial({ color: rims[i], transparent: true, opacity: .68 }));
    rim.position.copy(slab.position);
    group.add(rim);
    const surface = new Mesh(new PlaneGeometry(width, width), coatings[i].material);
    surfaces.push(surface);
    surface.rotation.x = -Math.PI/2;
    surface.position.y = .002;
    group.add(surface);
    model.add(group);
    return group;
  });
  const terminals = [-1.18,1.18].flatMap(x => [-1.18,1.18].map(z => new Vector3(x,0,z)));
  const linePositions: number[] = [];
  terminals.forEach(({x,z}) => {
    for (let y = -1.62; y < 1.6; y += .10) linePositions.push(x,y,z,x,y+.042,z);
  });
  const wires = new LineSegments(new BufferGeometry(), new LineBasicMaterial({ color: 0xb7edc9, transparent: true, opacity: .46 }));
  wires.geometry.setAttribute("position", new Float32BufferAttribute(linePositions,3));
  model.add(wires);
  const signal = new Points(new BufferGeometry().setFromPoints(terminals), new PointsMaterial({ color: 0xbaffda, size: .065 }));
  model.add(signal);
  const canvas = renderer.domElement;
  host.append(canvas);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  let frame = 0, visible = false, lost = false, elapsed = 0, last = 0;
  let pointerX = 0, pointerY = 0, yaw = 0, pitch = 0, scroll = 0, progress = 0;
  let pulse = 0, inspecting = false, slowFrames = 0;
  let probePhase = 1, previousBoard = -1, lastPointerMove = -Infinity;
  const ray = new Raycaster();
  const cursor = new Vector2();
  const hits: Intersection[] = [];
  const hero = host.closest("section")!;
  let bounds = host.getBoundingClientRect();
  let hostTop = bounds.top + window.scrollY;
  let heroTop = 0, heroHeight = 1;
  function invalidate() {
    if (!frame && visible && !document.hidden && !lost) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  }
  function draw(time: number) {
    frame = 0;
    const interval = time-last;
    const dt = Math.max(0, interval)/1000;
    slowFrames = interval > 35 && interval < 160 ? slowFrames + 1 : 0;
    if (slowFrames === 8 && renderer.getPixelRatio() > 1) renderer.setPixelRatio(1);
    elapsed += dt;
    last = time;
    const ease = 1 - Math.exp(-dt * 12);
    yaw += (pointerX*.14-yaw)*ease;
    pitch += (pointerY*.085-pitch)*ease;
    progress += (scroll-progress)*ease;
    const assembly = Math.pow(Math.max(0, 1-elapsed/1.1),3);
    model.rotation.set(pitch, yaw+progress*.314-assembly*.21, 0);
    boards.forEach((board,i) => { board.position.y = elevations[i]*(1+progress*.08+assembly*.30); });
    pulse = Math.min(1, pulse + dt*.64);
    const flight = Math.min(1, pulse/.78);
    const spacing = 1 + progress*.08 + assembly*.30;
    wires.scale.y = spacing;
    signal.position.y = (1.62 - 3.24*flight) * spacing;
    signal.visible = pulse < .8;
    let inspected = -1;
    if (inspecting) {
      model.updateMatrixWorld(true);
      ray.setFromCamera(cursor.set(pointerX,-pointerY),camera);
      hits.length = 0;
      ray.intersectObjects(surfaces,false,hits);
      const hit = hits[0];
      if (hit?.uv) {
        inspected = surfaces.findIndex(surface => surface === hit.object);
        coatings[inspected].uniforms.uProbe.value.copy(hit.uv);
      }
    }
    if (inspected < 0) {
      probePhase = 1;
    } else {
      const movedRecently = time - lastPointerMove < 150;
      if (inspected !== previousBoard || (probePhase >= 1 && movedRecently)) probePhase = 0;
      probePhase = Math.min(1, probePhase + dt / .78);
    }
    previousBoard = inspected;
    let lightSettling = false;
    coatings.forEach(({uniforms},i) => {
      const phase = (pulse - i*.26)/.22;
      uniforms.uWave.value = phase >= 0 && phase < 1 ? phase*.65 : -1;
      uniforms.uProbePhase.value = i === inspected ? probePhase : 1;
      const target = i === inspected ? 1 : 0;
      uniforms.uInspection.value += (target-uniforms.uInspection.value)*ease;
      if (Math.abs(target-uniforms.uInspection.value) > .005) lightSettling = true;
    });
    const layer = inspected >= 0 ? inspected : pulse < 1 ? Math.min(3, Math.floor(pulse/.26)) : -1;
    if (host.dataset.layer !== String(layer)) host.dataset.layer = String(layer);
    renderer.render(scene,camera);
    if (!host.dataset.ready) host.dataset.ready = "true";
    if (assembly || pulse < 1 || probePhase < 1 || lightSettling || Math.abs(yaw-pointerX*.14)+Math.abs(pitch-pointerY*.085)+Math.abs(progress-scroll)>.0003) {
      frame = requestAnimationFrame(draw);
    }
  }
  function measure() {
    bounds = host.getBoundingClientRect();
    hostTop = bounds.top + window.scrollY;
    const rect = hero.getBoundingClientRect();
    heroTop = rect.top + window.scrollY;
    heroHeight = Math.max(1,rect.height);
  }
  function resize() {
    // Frustum matches the 520 × 420 fallback drawing at every panel width.
    const w = 520/71, h = 420/71, offset = 43/71;
    camera.left = -w/2+offset; camera.right = w/2+offset;
    camera.top = h/2+1/71; camera.bottom = -h/2+1/71;
    camera.updateProjectionMatrix();
    measure();
    renderer.setSize(bounds.width, bounds.height, false);
    invalidate();
  }
  function pointer(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    inspecting = true;
    lastPointerMove = performance.now();
    pointerX = (event.clientX-bounds.left)/bounds.width*2-1;
    pointerY = (event.pageY-hostTop)/bounds.height*2-1;
    invalidate();
  }
  function reset() { inspecting = false; pointerX = pointerY = 0; invalidate(); }
  function activate(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    measure(); pointer(event);
  }
  function scrolled() {
    if (!visible) return;
    scroll = Math.min(1,Math.max(0,(window.scrollY - heroTop)/heroHeight));
    invalidate();
  }
  function visibility() {
    if (document.hidden || !visible) { cancelAnimationFrame(frame); frame=0; }
    else { last=performance.now(); scrolled(); }
  }
  function contextLost() { lost=true; delete host.dataset.ready; delete host.dataset.layer; cancelAnimationFrame(frame); frame=0; }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; visibility(); });
  observer.observe(host);
  const size = new ResizeObserver(resize);
  size.observe(host);
  resize(); scrolled();
  canvas.addEventListener("webglcontextlost",contextLost);
  host.addEventListener("pointermove",pointer);
  host.addEventListener("pointerleave",reset);
  host.addEventListener("pointercancel",reset);
  host.addEventListener("pointerenter",activate);
  window.addEventListener("scroll",scrolled,{ passive:true });
  document.addEventListener("visibilitychange",visibility);
  return () => {
    observer.disconnect(); size.disconnect(); cancelAnimationFrame(frame);
    canvas.removeEventListener("webglcontextlost",contextLost);
    host.removeEventListener("pointermove",pointer); host.removeEventListener("pointerleave",reset); host.removeEventListener("pointerenter",activate);
    host.removeEventListener("pointercancel",reset);
    window.removeEventListener("scroll",scrolled); document.removeEventListener("visibilitychange",visibility);
    scene.traverse(obj => {
      if (obj instanceof Mesh || obj instanceof LineSegments || obj instanceof Points) {
        obj.geometry.dispose();
        const materials: Material[] = Array.isArray(obj.material) ? obj.material : [obj.material];
        materials.forEach(material => material.dispose());
      }
    });
    textures.forEach(texture => texture.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); delete host.dataset.ready; delete host.dataset.layer;
  };
}

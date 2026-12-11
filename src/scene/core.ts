import {
  Scene, Group, OrthographicCamera, WebGLRenderer, TextureLoader, SRGBColorSpace,
  BoxGeometry, PlaneGeometry, BufferGeometry, Float32BufferAttribute, EdgesGeometry,
  Mesh, MeshBasicMaterial, LineSegments, LineBasicMaterial, Color, Vector3,
  Points, PointsMaterial, type Material, type Texture,
} from "three";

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
    const surface = new Mesh(new PlaneGeometry(width, width), new MeshBasicMaterial({ map: textures[i], transparent: true, alphaTest: .3 }));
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
  let pulse = 1;
  const hero = host.closest("section")!;
  function invalidate() {
    if (!frame && visible && !document.hidden && !lost) frame = requestAnimationFrame(draw);
  }
  function draw(time: number) {
    frame = 0;
    const dt = Math.min((time-last)/1000,.05);
    elapsed += dt;
    last = time;
    const ease = 1 - Math.exp(-dt * 12);
    yaw += (pointerX*.14-yaw)*ease;
    pitch += (pointerY*.085-pitch)*ease;
    progress += (scroll-progress)*ease;
    const assembly = Math.pow(Math.max(0, 1-elapsed/1.1),3);
    model.rotation.set(pitch, yaw+progress*.314-assembly*.21, 0);
    boards.forEach((board,i) => { board.position.y = elevations[i]*(1+progress*.08+assembly*.30); });
    pulse = Math.min(1, pulse + dt*.9);
    signal.position.y = -1.62 + 3.24*pulse;
    renderer.render(scene,camera);
    host.dataset.ready = "true";
    if (assembly || pulse < 1 || Math.abs(yaw-pointerX*.14)+Math.abs(pitch-pointerY*.085)+Math.abs(progress-scroll)>.0003) invalidate();
  }
  function resize() {
    // Frustum matches the 520 × 420 fallback drawing at every panel width.
    const w = 520/71, h = 420/71, offset = 43/71;
    camera.left = -w/2+offset; camera.right = w/2+offset;
    camera.top = h/2+1/71; camera.bottom = -h/2+1/71;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    invalidate();
  }
  function pointer(event: PointerEvent) {
    const rect = host.getBoundingClientRect();
    pointerX = (event.clientX-rect.left)/rect.width*2-1;
    pointerY = (event.clientY-rect.top)/rect.height*2-1;
    invalidate();
  }
  function reset() { pointerX = pointerY = 0; invalidate(); }
  function activate() { pulse=0; invalidate(); }
  function scrolled() {
    const rect = hero.getBoundingClientRect();
    scroll = Math.min(1,Math.max(0,-rect.top/rect.height));
    invalidate();
  }
  function visibility() {
    if (document.hidden || !visible) { cancelAnimationFrame(frame); frame=0; }
    else { last=performance.now(); invalidate(); }
  }
  function contextLost() { lost=true; delete host.dataset.ready; cancelAnimationFrame(frame); frame=0; }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; visibility(); });
  observer.observe(host);
  const size = new ResizeObserver(resize);
  size.observe(host);
  resize(); scrolled();
  canvas.addEventListener("webglcontextlost",contextLost);
  host.addEventListener("pointermove",pointer);
  host.addEventListener("pointerleave",reset);
  host.addEventListener("pointerenter",activate);
  window.addEventListener("scroll",scrolled,{ passive:true });
  document.addEventListener("visibilitychange",visibility);
  return () => {
    observer.disconnect(); size.disconnect(); cancelAnimationFrame(frame);
    canvas.removeEventListener("webglcontextlost",contextLost);
    host.removeEventListener("pointermove",pointer); host.removeEventListener("pointerleave",reset); host.removeEventListener("pointerenter",activate);
    window.removeEventListener("scroll",scrolled); document.removeEventListener("visibilitychange",visibility);
    scene.traverse(obj => {
      if (obj instanceof Mesh || obj instanceof LineSegments || obj instanceof Points) {
        obj.geometry.dispose();
        const materials: Material[] = Array.isArray(obj.material) ? obj.material : [obj.material];
        materials.forEach(material => material.dispose());
      }
    });
    textures.forEach(texture => texture.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); delete host.dataset.ready;
  };
}

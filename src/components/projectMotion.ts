import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function diagramTrail(figure: HTMLElement) {
  const ns = "http://www.w3.org/2000/svg";
  const overlay = document.createElementNS(ns, "svg");
  const ribbon = document.createElementNS(ns, "path");
  overlay.setAttribute("class", "diagram-trail");
  overlay.setAttribute("aria-hidden", "true");
  overlay.append(ribbon);
  figure.append(overlay);

  const lifetime = 280;
  type Sample = { x: number; y: number; time: number };
  const samples: Sample[] = [];
  let frame = 0;
  const wires = figure.querySelectorAll<SVGGElement>("g[data-from]");
  const nodes = figure.querySelectorAll<SVGGElement>("g[data-node]");
  let activePart: SVGGElement | null = null;

  function illuminate(part: SVGGElement | null) {
    if (part === activePart) return;
    activePart = part;
    const neighbors = new Set<string>();
    for (const wire of wires) {
      const from = wire.dataset.from!, to = wire.dataset.to!;
      const hoveredNode = part?.dataset.node;
      const connected = wire.ownerSVGElement === part?.ownerSVGElement &&
        (wire === part || hoveredNode === from || hoveredNode === to);
      wire.toggleAttribute("data-lit", connected);
      wire.toggleAttribute("data-reverse", connected && hoveredNode === to);
      if (connected) { neighbors.add(from); neighbors.add(to); }
    }
    for (const node of nodes) {
      node.toggleAttribute("data-lit", node.ownerSVGElement === part?.ownerSVGElement && neighbors.has(node.dataset.node!));
      node.toggleAttribute("data-direct", node === part);
    }
  }

  function draw(now: number) {
    frame = 0;
    const head = samples.at(-1);
    if (!head || now - head.time >= lifetime) {
      ribbon.removeAttribute("d");
      // Retain the resting position as the start of the next stroke.
      if (head) samples.splice(0, samples.length - 1);
      return;
    }
    const cutoff = now - lifetime;
    while (samples.length > 2 && samples[1].time <= cutoff) samples.shift();
    const [tail, next] = samples;
    if (tail.time < cutoff && next) {
      const fraction = (cutoff - tail.time) / (next.time - tail.time);
      tail.x += (next.x - tail.x) * fraction;
      tail.y += (next.y - tail.y) * fraction;
      tail.time = cutoff;
    }

    const bounds = overlay.getBoundingClientRect();
    const left: string[] = [], right: string[] = [];
    for (const [i, point] of samples.entries()) {
      const previous = samples[Math.max(0, i - 1)];
      const following = samples[Math.min(samples.length - 1, i + 1)];
      const dx = following.x - previous.x, dy = following.y - previous.y;
      const length = Math.hypot(dx, dy) || 1;
      const halfWidth = 2.2 * i / (samples.length - 1);
      const nx = -dy / length * halfWidth, ny = dx / length * halfWidth;
      const x = point.x - bounds.left - window.scrollX;
      const y = point.y - bounds.top - window.scrollY;
      left.push(`${(x + nx).toFixed(2)},${(y + ny).toFixed(2)}`);
      right.push(`${(x - nx).toFixed(2)},${(y - ny).toFixed(2)}`);
    }
    ribbon.setAttribute("d", "M" + left.concat(right.reverse()).join(" L") + " Z");
    ribbon.style.opacity = String(Math.min(1, 1 - (now - head.time) / lifetime));
    frame = requestAnimationFrame(draw);
  }

  function follow(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const target = event.target instanceof Element ? event.target : null;
    illuminate(target?.closest<SVGGElement>("g[data-node],g[data-from]") ?? null);
    const last = samples.at(-1);
    const now = performance.now();
    if (last && last.x === event.pageX && last.y === event.pageY) return;
    if (last && now - last.time >= lifetime) {
      samples.splice(0, samples.length - 1);
      last.time = now - 16;
    }
    samples.push({x:event.pageX, y:event.pageY, time:now});
    if (samples.length > 48) samples.shift();
    if (!frame && samples.length > 1) frame = requestAnimationFrame(draw);
  }
  function clear() {
    illuminate(null);
    cancelAnimationFrame(frame);
    frame = 0;
    samples.length = 0;
    ribbon.removeAttribute("d");
  }
  figure.addEventListener("pointerenter", follow);
  figure.addEventListener("pointermove", follow);
  figure.addEventListener("pointerleave", clear);
  figure.addEventListener("pointercancel", clear);
  window.addEventListener("blur", clear);
  return () => {
    clear();
    figure.removeEventListener("pointerenter", follow);
    figure.removeEventListener("pointermove", follow);
    figure.removeEventListener("pointerleave", clear);
    figure.removeEventListener("pointercancel", clear);
    window.removeEventListener("blur", clear);
    overlay.remove();
  };
}

// Keep the full route readable underneath the traveling signal.
export function projectMotion(figure: HTMLElement, desktop: boolean) {
  const sequence = gsap.timeline({paused:true,defaults:{autoRound:false}});
  const inbound = figure.querySelectorAll(".inbound");
  const outbound = figure.querySelectorAll(".outbound");
  const api = figure.querySelectorAll(".main-node > rect");
  sequence.set(inbound, {opacity:1,strokeDashoffset:.14})
    .to(inbound, {strokeDashoffset:-1.02,duration:.38,ease:"power1.inOut"})
    .set(inbound, {opacity:0})
    .fromTo(api, {strokeWidth:.8}, {strokeWidth:2.15,duration:.17,yoyo:true,repeat:1,immediateRender:false}, .26)
    .set(outbound, {opacity:1,strokeDashoffset:.14}, .42);
  // Corresponding paths in the narrow and wide diagrams share the same clock.
  outbound.forEach((path, i) => sequence.to(path, {
    strokeDashoffset:-1.02,duration:desktop ? .55 : .32,ease:"power1.inOut",
  }, .42 + (desktop ? (i % 3) * .085 : 0)));
  sequence.set(outbound, {opacity:0});

  let visible = false;
  let played = false;
  function play() {
    if (visible && !document.hidden) {
      sequence.restart();
      played = true;
    }
  }
  function sync() {
    if (!visible || document.hidden) sequence.pause();
    else if (!played) play();
    else if (sequence.progress() < 1) sequence.resume();
  }
  ScrollTrigger.create({
    trigger:figure,start:"top 81%",end:"bottom 12%",
    onToggle:trigger => { visible = trigger.isActive; sync(); },
  });
  if (desktop) {
    gsap.fromTo(figure, {"--grid-travel":"-8px"}, {"--grid-travel":"8px",ease:"none",
      scrollTrigger:{trigger:figure,start:"top bottom",end:"bottom top",scrub:.32}});
  }
  const details = figure.closest("article")?.querySelector("details");
  function toggle() { if (details?.open) play(); }
  details?.addEventListener("toggle",toggle);
  document.addEventListener("visibilitychange",sync);
  return () => {
    details?.removeEventListener("toggle",toggle);
    document.removeEventListener("visibilitychange",sync);
  };
}

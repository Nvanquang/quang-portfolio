"use client";
import { useEffect, useRef } from "react";
import { Box, ScanLine } from "lucide-react";
import { layers } from "@/data/portfolio";

export function Core() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const eligible = matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let cleanup: (() => void) | undefined;
    let generation = 0;
    let intersecting = false;
    let idle: number | undefined;
    const device = navigator as Navigator & { deviceMemory?: number };
    if ((device.deviceMemory && device.deviceMemory < 4) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 3)) return;
    function sync() {
      const id = ++generation;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      cleanup?.();
      cleanup = undefined;
      if (eligible.matches && intersecting) {
        const load = () => void import("@/scene/core").then(async ({ mountCore }) => {
          if (id !== generation) return;
          const dispose = await mountCore(el, () => id === generation);
          if (id === generation) cleanup = dispose;
          else dispose?.();
        }).catch(() => { /* The SVG is present in the exported HTML. */ });
        if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(load, { timeout: 1500 });
        else load();
      }
    }
    // Skip the import entirely when the initial URL opens a lower section.
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        intersecting = true;
        sync();
        visibility.disconnect();
      }
    });
    visibility.observe(el);
    eligible.addEventListener("change", sync);
    return () => {
      generation++;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      visibility.disconnect();
      cleanup?.();
      eligible.removeEventListener("change", sync);
    };
  }, []);
  return <figure className="core-panel">
    <div className="core-top mono"><span><b>FIG. 01</b> / SYSTEM MODEL</span><ScanLine size={17} aria-hidden/></div>
    <div className="core-stage">
      <svg className="draft-lines" viewBox="0 0 520 420" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="0.8">
        <ellipse cx="217" cy="302" rx="196" ry="83" strokeDasharray="3 7"/>
        <ellipse cx="217" cy="302" rx="183" ry="75"/><path d="M217 9v391M12 304h390" strokeDasharray="3 7"/>
      </g></svg>
      <div className="scene-host" ref={host} aria-hidden="true"/>
      <ol className="layer-labels" aria-label="Application layers">{layers.map((label,i)=><li key={label} style={{top:`${18+i*16.4}%`}}><span>L0{i+1}</span>{label}</li>)}</ol>
    </div>
    <figcaption><span><Box aria-hidden size={17}/>Architecture Core</span><span className="mono">EXPLODED VIEW</span></figcaption>
  </figure>;
}

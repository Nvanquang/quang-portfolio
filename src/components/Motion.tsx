"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { diagramTrail, projectMotion } from "./projectMotion";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Motion({ children }: {children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const strip = root.current!.querySelector<HTMLElement>(".tech-strip")!;
      let inView = false;
      const syncTicker = () => strip.toggleAttribute("data-inactive", !inView || document.hidden);
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncTicker();
      });
      observer.observe(strip);
      document.addEventListener("visibilitychange", syncTicker);
      gsap.timeline({defaults:{ease:"power3.out",clearProps:"transform,opacity"}})
        .from(select(".profession"), {opacity:.7,y:8,duration:.4})
        .from(select(".line-mask > span"), {yPercent:34,opacity:.78,duration:.62,stagger:.10}, .06);
      for (const element of select(".section-title, .work-info, .contact-content")) {
        gsap.from(element, {opacity:.75,y:element.matches(".work-info") ? 16 : 20,duration:.55,immediateRender:false,
          scrollTrigger:{trigger:element,start:"top 88%",once:true},clearProps:"transform,opacity"});
      }
      gsap.from(select(".skill-rule"), {scaleX:0,transformOrigin:"left",duration:.45,stagger:.08,immediateRender:false,
        scrollTrigger:{trigger:"#stack .skills",start:"top 86%",once:true}});
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", syncTicker);
        strip.removeAttribute("data-inactive");
      };
    });
    media.add({ desktop:"(min-width: 768px)", motion:"(prefers-reduced-motion: no-preference)" }, context => {
      if (!context.conditions?.motion) return;
      const desktop = !!context.conditions.desktop;
      const cleanups = select(".diagram").map(figure => projectMotion(figure,desktop));
      return () => cleanups.forEach(cleanup => cleanup());
    });
    media.add("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = select(".diagram").map(diagramTrail);
      return () => cleanups.forEach(cleanup => cleanup());
    });
    let mounted = true;
    void document.fonts.ready.then(()=> { if(mounted) ScrollTrigger.refresh(); });
    const container = root.current;
    const refresh = (event: Event) => {
      if (event.target instanceof HTMLDetailsElement && event.target.classList.contains("case-details")) ScrollTrigger.refresh(true);
    };
    container?.addEventListener("toggle",refresh,true);
    return () => {mounted=false; media.revert(); container?.removeEventListener("toggle",refresh,true);};
  },{scope:root});
  return <div ref={root}>{children}</div>;
}

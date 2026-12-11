"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Motion({ children }: {children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(select(".hero-intro"), {opacity:.65,y:12,duration:.55,stagger:.06,ease:"power2.out"});
      for (const element of select(".section-title, .work-info, .contact-content")) {
        gsap.from(element, {opacity:.75,y:element.matches(".work-info") ? 16 : 20,duration:.55,immediateRender:false,
          scrollTrigger:{trigger:element,start:"top 88%",once:true},clearProps:"transform,opacity"});
      }
      gsap.from(select(".skill-rule"), {scaleX:0,transformOrigin:"left",duration:.45,stagger:.08,immediateRender:false,
        scrollTrigger:{trigger:"#stack .skills",start:"top 86%",once:true}});
    });
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      for (const diagram of select(".diagram")) {
        gsap.from(diagram.querySelectorAll(".connector"), {strokeDashoffset:1,strokeDasharray:1,duration:.8,ease:"power2.inOut",immediateRender:false,
          scrollTrigger:{trigger:diagram,start:"top 80%",once:true}});
      }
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

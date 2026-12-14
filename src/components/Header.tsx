"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = ["Work", "Stack", "About", "Contact"];
export function Header() {
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  useEffect(() => {
    const sections = links.map(name => document.getElementById(name.toLowerCase())!);
    let frame = 0;
    function update() {
      frame = 0;
      const current = sections.filter(s => s.getBoundingClientRect().top <= window.innerHeight * .36).at(-1);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contact" : current?.id || "");
    }
    function schedule() {
      if (window.innerWidth >= 768 && menu.current?.open) menu.current.open = false;
      if (!frame) frame = requestAnimationFrame(update);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        summary.current?.focus();
      }
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("keydown", escape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  function navigation(mobile = false) {
    return links.map(name => {
      const id = name.toLowerCase();
      return <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
        className={id === "contact" ? "nav-contact" : ""} onClick={() => {
          if (mobile && menu.current) {
            menu.current.open = false;
            document.getElementById(id)?.focus({ preventScroll: true });
          }
        }}>{name}{id === "contact" && <ArrowUpRight size={15} aria-hidden/>}</a>;
    });
  }
  return <header className="header"><div className="wrap nav-inner">
    <a href="#home" className="brand" aria-label="NQ. — Nguyen Van Quang, home">NQ<span>.</span></a>
    <span className="edition mono">Portfolio <i>/</i> 2026</span>
    <nav className="wide-nav" aria-label="Main">{navigation()}</nav>
    <details className="mobile-nav" ref={menu}><summary ref={summary} aria-label="Navigation menu"><Menu className="open-menu"/><X className="close-menu"/></summary><nav aria-label="Mobile">{navigation(true)}</nav></details>
  </div></header>;
}

import { ArrowDown, ArrowUp, ArrowUpRight, Asterisk, MapPin, GraduationCap, Layers3, Code2, Database, Network, Wrench, Pause, Play } from "lucide-react";
import { profile, strip, toolkit } from "@/data/portfolio";
import { Core } from "./Core";
import { Marker, Action } from "./UI";

function TechStrip() {
  const items = strip.map(tech => <li key={tech}><Asterisk size={13} aria-hidden/>{tech}</li>);
  return <div className="tech-strip">
    <input id="pause-tech" className="ticker-switch sr-only" type="checkbox" aria-label="Pause technology ticker"/>
    <div className="ticker-window">
      <div className="ticker-track">
        <ul aria-label="Technologies">{items}</ul>
        <ul aria-hidden="true">{items}</ul>
      </div>
    </div>
    <label htmlFor="pause-tech" className="ticker-control">
      <Pause size={15} className="pause-icon" aria-hidden/><Play size={15} className="play-icon" aria-hidden/>
    </label>
  </div>;
}

export function Hero() {
  return <><section id="home" className="hero wrap" tabIndex={-1}>
    <div className="hero-grid"><div className="hero-copy">
      <Marker number="01">Introduction</Marker>
      <p className="profession mono hero-intro">{profile.role}</p>
      <h1>NGUYEN VAN<br/>QUANG<span>.</span></h1>
      <p className="tagline"><span className="line-mask"><span>Building interfaces.</span></span>{" "}<span className="line-mask"><span>Engineering systems.</span></span></p>
      <p className="intro">{profile.intro}</p>
      <div className="actions"><Action href="#work" primary>View selected work</Action><Action href={profile.github}>GitHub</Action></div>
    </div><Core/></div>
    <div className="hero-foot mono"><a href="#work"><ArrowDown size={14} aria-hidden/>Scroll to explore</a><span><MapPin size={13} aria-hidden/>Based in Vietnam<i>/</i>Software engineering</span></div>
  </section><TechStrip/></>;
}
const skillIcons = [Layers3,Code2,Database,Network,Wrench];
export function Stack() {
  return <section className="stack-section" id="stack" tabIndex={-1}><div className="content-section wrap stack-grid">
    <div className="section-title"><Marker number="03">Toolkit</Marker><h2>Built across<br/>the stack<span>.</span></h2></div>
    <div className="skills">{toolkit.map(([name,items],i)=>{ const Icon=skillIcons[i]; return <div className="skill" key={name}><div className="skill-rule"/><h3><Icon size={21} aria-hidden/>{name}</h3><p>{items.join("  /  ")}</p></div>; })}</div>
  </div></section>;
}
export function About() {
  return <section id="about" tabIndex={-1} className="content-section wrap about-grid"><div className="section-title"><Marker number="04">About</Marker>
    <h2>A developer who builds beyond the interface<span>.</span></h2><p>{profile.about}</p><p>{profile.interests}</p></div>
    <div className="education"><p className="mono education-label"><GraduationCap size={19} aria-hidden/>Education</p>
    <h3>{profile.school}</h3><p>{profile.degree}</p><p className="mono">{profile.studyPeriod}</p>
    <div className="gpa"><strong>{profile.gpa}</strong><span>/ 4.0 GPA</span></div>
    <h4>Academic Excellence Scholarships</h4><ul>{profile.scholarships.map(s=><li key={s}>{s}</li>)}</ul></div></section>;
}
export function Contact() {
  return <><section id="contact" tabIndex={-1} className="contact"><div className="content-section wrap">
    <Marker number="05">Contact</Marker><div className="contact-content">
    <h2>Let’s build something<br/>that works<span>.</span></h2>
    <div><a className="email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} aria-hidden/></a>
    <Action href={profile.github}>GitHub</Action></div></div>
  </div></section><footer><div className="wrap"><span>© 2026 {profile.name}</span><span>{profile.role}</span><a href="#home">Back to top <ArrowUp size={15} aria-hidden/></a></div></footer></>;
}

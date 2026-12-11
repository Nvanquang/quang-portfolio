import { AppWindow, Boxes, CalendarDays, ChevronDown, Database, FileBox, Radio, Server, Users, Wallet, type LucideIcon } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Marker } from "./UI";

type Project = (typeof projects)[number];
function DiagramNode({x,y,label,icon: Icon,accent=false}: {x:number;y:number;label:string;icon:LucideIcon;accent?:boolean}) {
  return <g transform={`translate(${x},${y})`} className={accent?"node main-node":"node"}>
    <rect width="106" height="41" rx="3"/>
    <Icon x={8} y={12} width={16} height={16} strokeWidth={1.5}/>
    <text x="31" y="25">{label}</text>
  </g>;
}
function Diagram({project}: {project:Project}) {
  const lms = project.id === "lms";
  const connections = ["M117 101H155", "M261 101H280Q286 101 286 95V50Q286 44 292 44H316","M261 101H316","M261 101H280Q286 101 286 107V152Q286 158 292 158H316"];
  return <figure className="diagram"><div className="diag-frame mono"><span>FIG. {project.number}</span><span>{lms?"APPLICATION ARCHITECTURE":"TRANSACTION FLOW"}</span></div>
    <svg className="wide-flow" viewBox="0 0 435 205" role="img" aria-label={project.diagram}>
      {connections.map((d,i)=><path key={d} d={d} pathLength="1" className={`connector ${i===3?"warm-line":""}`}/>)}
      <DiagramNode x={11} y={81} icon={lms?Users:AppWindow} label={lms?"Class roles":"Web / app"}/>
      <DiagramNode x={155} y={81} icon={Server} label={lms?"Spring Boot":"Booking API"} accent/>
      <DiagramNode x={316} y={24} icon={lms?Database:CalendarDays} label={lms?"PostgreSQL":"Schedule"}/>
      <DiagramNode x={316} y={81} icon={lms?FileBox:Wallet} label={lms?"R2 storage":"VNPay"}/>
      <DiagramNode x={316} y={138} icon={lms?Radio:Wallet} label={lms?"FCM push":"Refunds"}/>
      <text x="64" y="145" className="diagram-note">{lms?"FRONTEND":"CLIENTS"}</text>
    </svg>
    <svg className="compact-flow" viewBox="0 0 290 152" role="img" aria-label={project.diagram}>
      <path className="connector" pathLength="1" d="M125 30h35m53 20v28M49 102V78h192v24m-96-24v24"/>
      <DiagramNode x={19} y={9} icon={lms?Users:AppWindow} label={lms?"Class roles":"Web / app"}/>
      <DiagramNode x={160} y={9} icon={Server} label={lms?"Spring Boot":"Booking API"} accent/>
      {(lms?["PostgreSQL","R2 storage","FCM push"]:["Schedule","VNPay","Refunds"]).map((label,i)=>
        <g key={label} className="node" transform={`translate(${4+i*96} 102)`}><rect width="90" height="35" rx="3"/><text x="45" y="22" textAnchor="middle">{label}</text></g>)}
    </svg>
    <figcaption><Boxes size={16} aria-hidden/>{project.caption}<span className="mono">Conceptual</span></figcaption>
  </figure>;
}
export function Work() {
  return <section className="content-section wrap" id="work" tabIndex={-1}>
    <div className="section-title"><Marker number="02">Selected work</Marker><h2>Selected work<span>.</span></h2></div>
    {projects.map(project=><article className="work-row" key={project.id}>
      <Diagram project={project}/>
      <div className="work-info"><p className="mono project-date"><b>{project.number}</b> / {project.period}</p>
        <h3>{project.name}</h3><p className="role">{project.role}</p><p>{project.summary}</p>
        <ul className="tags" aria-label="Project technologies">{project.tech.map(t=><li key={t}>{t}</li>)}</ul>
        <details className="case-details"><summary>Read case study <ChevronDown size={16} aria-hidden/></summary>
          <h4>My contributions</h4><ul>{project.contributions.map(c=><li key={c}>{c}</li>)}</ul>
        </details>
      </div></article>)}
  </section>;
}

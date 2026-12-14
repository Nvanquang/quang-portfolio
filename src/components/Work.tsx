import { AppWindow, Boxes, CalendarDays, ChevronDown, Database, FileBox, Radio, Server, Users, Wallet, type LucideIcon } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Action, Marker } from "./UI";

type Project = (typeof projects)[number];
function FlowPaths({ paths, labels }: {paths: string[]; labels: string[]}) {
  return paths.map((d, i) => <g key={d} data-from={labels[i === 0 ? 0 : 1]} data-to={labels[i + 1]} aria-hidden="true">
    <path d={d} className="wire-hit"/>
    <path d={d} className={`connector ${i === 3 ? "warm-line" : ""}`}/>
    <path d={d} pathLength="1" className={`flow-packet ${i === 0 ? "inbound" : "outbound"} ${i === 3 ? "warm-packet" : ""}`}/>
    <path d={d} pathLength="1" className="wire-glint"/>
  </g>);
}
function DiagramNode({x,y,label,icon: Icon,accent=false}: {x:number;y:number;label:string;icon:LucideIcon;accent?:boolean}) {
  return <g data-node={label} transform={`translate(${x},${y})`} className={accent?"node main-node":"node"}>
    <rect width="106" height="41" rx="3"/>
    <Icon x={8} y={12} width={16} height={16} strokeWidth={1.5}/>
    <text x="31" y="25">{label}</text>
  </g>;
}
function Diagram({project}: {project:Project}) {
  const lms = project.id === "lms";
  const labels = lms ? ["Class roles","Spring Boot","PostgreSQL","R2 storage","FCM push"] : ["Web / app","Booking API","Schedule","VNPay","Refunds"];
  const connections = ["M117 101H155", "M261 101H280Q286 101 286 95V50Q286 44 292 44H316","M261 101H316","M261 101H280Q286 101 286 107V152Q286 158 292 158H316"];
  return <figure className="diagram"><div className="diag-frame mono"><span>FIG. {project.number}</span><span>{lms?"APPLICATION ARCHITECTURE":"TRANSACTION FLOW"}</span></div>
    <svg className="wide-flow" viewBox="0 0 435 205" role="img" aria-label={project.diagram}>
      <FlowPaths paths={connections} labels={labels}/>
      <DiagramNode x={11} y={81} icon={lms?Users:AppWindow} label={labels[0]}/>
      <DiagramNode x={155} y={81} icon={Server} label={labels[1]} accent/>
      <DiagramNode x={316} y={24} icon={lms?Database:CalendarDays} label={labels[2]}/>
      <DiagramNode x={316} y={81} icon={lms?FileBox:Wallet} label={labels[3]}/>
      <DiagramNode x={316} y={138} icon={lms?Radio:Wallet} label={labels[4]}/>
      <text x="64" y="145" className="diagram-note">{lms?"FRONTEND":"CLIENTS"}</text>
    </svg>
    <svg className="compact-flow" viewBox="0 0 290 152" role="img" aria-label={project.diagram}>
      <FlowPaths paths={["M125 30h35","M213 50v28H49v24","M213 50v28h-68v24","M213 50v28h28v24"]} labels={labels}/>
      <DiagramNode x={19} y={9} icon={lms?Users:AppWindow} label={labels[0]}/>
      <DiagramNode x={160} y={9} icon={Server} label={labels[1]} accent/>
      {labels.slice(2).map((label,i)=>
        <g key={label} data-node={label} className="node" transform={`translate(${4+i*96} 102)`}><rect width="90" height="35" rx="3"/><text x="45" y="22" textAnchor="middle">{label}</text></g>)}
    </svg>
    <figcaption><Boxes size={16} aria-hidden/>{project.caption}<span className="mono">Conceptual</span></figcaption>
  </figure>;
}
export function Work() {
  return <section className="content-section wrap" id="work" tabIndex={-1}>
    <div className="section-title"><Marker number="02">Selected work</Marker><h2>Selected work<span>.</span></h2></div>
    {projects.map(project=><article className="work-row" key={project.id}>
      <Diagram project={project}/>
      <div className="work-info">
        <div className="work-summary"><p className="mono project-date"><b>{project.number}</b> / {project.period}</p>
          <h3>{project.name}</h3><p className="role">{project.role}</p><p>{project.summary}</p></div>
        <div className="work-meta"><ul className="tags" aria-label="Project technologies">{project.tech.map(t=><li key={t}>{t}</li>)}</ul>
          <Action href={project.link.href} primary>{project.link.label}</Action></div>
        <details className="case-details"><summary><span>Read case study</span><ChevronDown size={16} aria-hidden/></summary>
          <h4>My contributions</h4><ul>{project.contributions.map(c=><li key={c}>{c}</li>)}</ul>
        </details>
      </div></article>)}
  </section>;
}

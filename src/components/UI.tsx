import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function Marker({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="marker mono"><span>{number}</span><i>/</i>{children}</p>;
}
export function Action({ href, children, primary = false }: {href: string; children: React.ReactNode; primary?: boolean}) {
  const Icon = href.startsWith("#") ? ArrowDownRight : ArrowUpRight;
  return <a className={`action ${primary ? "primary" : "secondary"}`} href={href}><span>{children}</span><Icon aria-hidden size={17}/></a>;
}

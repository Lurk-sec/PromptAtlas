import Link from "next/link";
import {Mountain,Lock} from "lucide-react";
import type {Prompt} from "@/lib/data";
export const Logo=()=><Link href="/" className="flex items-center gap-2 text-lg font-extrabold"><Mountain className="text-pine" aria-hidden/>PromptAtlas</Link>;
export const PromptCard=({p}:{p:Omit<Prompt,"text">})=><Link href={`/prompts/${p.slug}`} className="card block hover:ring-pine">
<p className="text-sm text-pine font-bold">{p.category}</p><h3 className="my-2 text-lg">{p.title}</h3><p className="text-muted">{p.desc}</p>
<p className="mt-4 flex items-center gap-1 text-sm">{p.premium&&<Lock size={14} aria-hidden/>}{p.premium?"Premium":"Free"}, {p.level}</p></Link>;
export const ToolGrid=({items}:{items:string[][]})=><div className="grid3">{items.map(([n,c,d,u])=><article key={n} className="card"><h3 className="text-lg">{n}</h3><p className="text-sm text-pine font-bold">{c}</p><p className="my-3 text-muted">{d}</p><a className="font-bold underline" href={u} target="_blank" rel="noreferrer">Visit {n}</a></article>)}</div>;

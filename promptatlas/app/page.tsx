import Link from "next/link";
import {PromptCard,ToolGrid} from "@/components/ui";
import Copy from "@/components/Copy";
import {categories,prompts,tools,guides} from "@/lib/data";
const H=({t}:{t:string})=><h2 className="mt-16 mb-5 text-2xl">{t}</h2>;
export default function Home(){const s=prompts[1];return <>
<section className="grid items-center gap-10 py-8 lg:grid-cols-2"><div><h1 className="text-5xl sm:text-6xl">Explore the world of AI.</h1><p className="my-6 max-w-md text-lg text-muted">Prompts, tools and plain-language guides to help beginners put AI to work.</p><Link className="btn" href="/prompts">Explore Library</Link></div>
<div className="card border-t-4 border-blue"><h2 className="text-xl">Try your first prompt</h2><p className="my-4 rounded-xl bg-mist p-4">{s.text}</p><Copy text={s.text}/></div></section>
<H t="Categories"/><div className="flex flex-wrap gap-2">{categories.map(c=><Link key={c} href={`/prompts?category=${encodeURIComponent(c)}`} className="rounded-full bg-white px-4 py-2 font-bold hover:text-blue">{c}</Link>)}</div>
<H t="Popular prompts"/><div className="grid3">{prompts.slice(0,3).map(({text,...p})=><PromptCard key={p.slug} p={p}/>)}</div>
<H t="Featured AI tools"/><ToolGrid items={tools.slice(0,3)}/>
<H t="Beginner guides"/><div className="grid3">{guides.slice(0,3).map(([s,t,c])=><Link key={s} href={`/guides#${s}`} className="card"><h3>{t}</h3><p className="text-muted">{c}</p></Link>)}</div>
<section className="mt-16 rounded-3xl bg-navy p-8 text-white"><h2 className="text-2xl">Premium, €3.99 a month</h2><p className="my-4">The planned plan for the full library. Payments are not active yet.</p><Link className="btn" href="/pricing">Compare plans</Link></section></>}

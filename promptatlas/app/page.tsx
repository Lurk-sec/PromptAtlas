import Link from "next/link";
import Copy from "@/components/Copy";
import {categories,prompts,guides} from "@/lib/data";
const spans=["sm:col-span-3","sm:col-span-3","sm:col-span-2","sm:col-span-4","sm:col-span-2","sm:col-span-2","sm:col-span-2"];
const ridges=[["M0 200V130L180 50l140 80L520 20l190 120 150-70 340 110v20Z","#17664C"],["M0 200v-40l240-60 190 70 250-90 230 100 290-60v80Z","#2A7D60"],["M0 200v-20l300-40 260 40 320-50 320 50v20Z","#F2F5F1"]];
export default function Home(){const s=prompts[1];return <>
<section className="relative overflow-hidden rounded-3xl bg-pine text-white"><div className="relative z-[1] max-w-2xl p-6 sm:p-12">
<h1 className="rise text-4xl sm:text-6xl">Find your way around AI.</h1><p className="rise my-5 text-lg" style={{animationDelay:".1s"}}>Ready-to-copy prompts and short guides for people who are just starting.</p>
<form action="/prompts" className="rise flex gap-2" style={{animationDelay:".2s"}}><input className="field" type="search" name="q" aria-label="Search prompts" placeholder="Try “email” or “dinner”"/><button className="rounded-full bg-amber px-6 font-bold text-navy transition-transform active:scale-95">Search</button></form></div>
<svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="block h-32 w-full sm:h-48" aria-hidden>{ridges.map(([d,f],i)=><path key={f} d={d} fill={f} className="rise" style={{animationDelay:`${.15+i*.12}s`}}/>)}</svg></section>
<h2 className="mt-10 mb-4 text-3xl">Choose your trail</h2>
<div className="grid gap-3 sm:grid-cols-6">{categories.map((c,i)=>{const n=prompts.filter(p=>p.category===c).length;return <Link key={c} href={`/prompts?category=${encodeURIComponent(c)}`} className={`card rise ${spans[i]} flex min-h-32 flex-col justify-end`} style={{animationDelay:`${.3+i*.05}s`}}><h3 className="text-lg">{c}</h3><p className="text-sm text-muted">{n} {n===1?"prompt":"prompts"}</p></Link>})}</div>
<section className="reveal mt-16 grid gap-10 lg:grid-cols-2"><div><h2 className="mb-4 text-3xl">Try one now</h2><p className="card mb-4 border-l-4 border-l-amber">{s.text}</p><Copy text={s.text}/></div>
<div><h2 className="mb-4 text-3xl">Start learning</h2><ul className="divide-y divide-pine/15">{guides.slice(0,3).map(([id,t,c])=><li key={id} className="flex justify-between gap-4 py-4 font-bold"><Link href={`/guides#${id}`} className="link">{t}</Link><span className="text-pine">{c}</span></li>)}</ul></div></section>
<p className="reveal mt-14 text-muted">A Premium plan at €3.99 a month is planned. <Link className="underline" href="/pricing">See the plans</Link></p></>}

import Link from "next/link";
import Copy from "@/components/Copy";
import {categories,prompts,guides} from "@/lib/data";
const spans=["sm:col-span-3","sm:col-span-3","sm:col-span-2","sm:col-span-4","sm:col-span-2","sm:col-span-2","sm:col-span-2"];
export default function Home(){const s=prompts[1];return <>
<section className="max-w-2xl"><h1 className="text-4xl sm:text-5xl">Find your way around AI.</h1><p className="my-4 text-lg text-muted">Ready-to-copy prompts and short guides for people who are just starting.</p>
<form action="/prompts" className="flex gap-2"><input className="field" type="search" name="q" aria-label="Search prompts" placeholder="Try “email” or “dinner”"/><button className="btn">Search</button></form></section>
<h2 className="mt-12 mb-4 text-2xl">The map</h2>
<div className="map grid gap-2 rounded-3xl border-2 border-green/30 bg-white p-2 sm:grid-cols-6">{categories.map((c,i)=>{const n=prompts.filter(p=>p.category===c).length;return <Link key={c} href={`/prompts?category=${encodeURIComponent(c)}`} className={`${spans[i]} flex min-h-28 flex-col justify-end rounded-2xl p-4 ${i%2?"bg-green/10 hover:bg-green/20":"bg-blue/10 hover:bg-blue/20"}`}><h3 className="text-lg">{c}</h3><p className="text-sm">{n} {n===1?"prompt":"prompts"}</p></Link>})}</div>
<section className="mt-14 grid gap-10 lg:grid-cols-2"><div><h2 className="mb-4 text-2xl">Try one now</h2><p className="mb-4 border-l-4 border-blue bg-white p-4">{s.text}</p><Copy text={s.text}/></div>
<div><h2 className="mb-4 text-2xl">Start learning</h2><ul className="divide-y divide-navy/10">{guides.slice(0,3).map(([id,t,c])=><li key={id}><Link href={`/guides#${id}`} className="flex justify-between gap-4 py-4 font-bold hover:text-blue">{t}<span className="text-green">{c}</span></Link></li>)}</ul></div></section>
<p className="mt-14 text-muted">A Premium plan at €3.99 a month is planned. <Link className="underline" href="/pricing">See the plans</Link></p></>}

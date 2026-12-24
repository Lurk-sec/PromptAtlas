import Link from "next/link";
import {notFound} from "next/navigation";
import Copy from "@/components/Copy";
import {prompts} from "@/lib/data";
export default async function Page({params}:{params:Promise<{slug:string}>}){
const {slug}=await params;const p=prompts.find(x=>x.slug===slug);if(!p)notFound();
return <article className="mx-auto max-w-2xl"><Link className="underline" href="/prompts">Back to prompts</Link><h1 className="mt-4 text-4xl">{p.title}</h1><p className="my-3 text-muted">{p.desc} {p.category}, {p.level}.</p>
<div className="card">{p.premium?<><p className="mb-4">This is a Premium prompt. Premium access is not available in this demonstration.</p><Link className="btn" href="/pricing">See pricing</Link></>:<><p className="mb-5 whitespace-pre-wrap">{p.text}</p><Copy text={p.text}/></>}</div></article>}

"use client";
import {useState} from "react";
import {PromptCard} from "./ui";
import type {Prompt} from "@/lib/data";
export default function Library({items,categories,initial="Tous",query=""}:{query?:string;initial?:string;items:Omit<Prompt,"text">[];categories:string[]}){
const [q,setQ]=useState(query);const [c,setC]=useState(categories.includes(initial)?initial:"Tous");
const list=items.filter(p=>(c==="Tous"||p.category===c)&&`${p.title} ${p.desc}`.toLowerCase().includes(q.trim().toLowerCase()));
return <><input className="field" type="search" aria-label="Rechercher des prompts" placeholder="Rechercher des prompts" value={q} onChange={e=>setQ(e.target.value)}/>
<div className="my-4 flex flex-wrap gap-2">{["Tous",...categories].map(x=><button key={x} aria-pressed={c===x} onClick={()=>setC(x)} className={`rounded-full px-4 py-2 text-sm font-bold ${c===x?"bg-ink text-white":"bg-white"}`}>{x}</button>)}</div>
{list.length?<div className="grid3">{list.map(p=><PromptCard key={p.slug} p={p}/>)}</div>:<p className="card">Aucun prompt trouvé. Essayez un autre mot ou choisissez Tous.</p>}</>}

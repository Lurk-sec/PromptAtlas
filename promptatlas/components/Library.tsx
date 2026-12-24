"use client";
import {useState} from "react";
import {PromptCard} from "./ui";
import type {Prompt} from "@/lib/data";
export default function Library({items,categories,initial="All",query=""}:{query?:string;initial?:string;items:Omit<Prompt,"text">[];categories:string[]}){
const [q,setQ]=useState(query);const [c,setC]=useState(categories.includes(initial)?initial:"All");
const list=items.filter(p=>(c==="All"||p.category===c)&&`${p.title} ${p.desc}`.toLowerCase().includes(q.trim().toLowerCase()));
return <><input className="field" type="search" aria-label="Search prompts" placeholder="Search prompts" value={q} onChange={e=>setQ(e.target.value)}/>
<div className="my-4 flex flex-wrap gap-2">{["All",...categories].map(x=><button key={x} aria-pressed={c===x} onClick={()=>setC(x)} className={`rounded-full px-4 py-2 text-sm font-bold ${c===x?"bg-navy text-white":"bg-white"}`}>{x}</button>)}</div>
{list.length?<div className="grid3">{list.map(p=><PromptCard key={p.slug} p={p}/>)}</div>:<p className="card">No prompts match. Try another word or choose All.</p>}</>}

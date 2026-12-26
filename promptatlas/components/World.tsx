"use client";
import {useEffect,useState} from "react";
import {Check,Lock,Brain,MessageSquareText,Network,Database,Bot,ArrowRight} from "lucide-react";
import Link from "next/link";
import {lessons} from "@/lib/lessons";
import {read,passed,type P} from "@/lib/progress";
export default function World(){const [p,setP]=useState<P>({});useEffect(()=>setP(read()),[]);
const icons=[Brain,MessageSquareText,Network,Database,Bot],wins=lessons.map(l=>passed(p[l.id],4)),done=wins.filter(Boolean).length,now=Math.max(0,wins.indexOf(false));
return <><div className="night p-6 sm:p-9"><p className="text-sm font-bold text-ice">Monde 1</p><h2 className="my-2 text-3xl">Comprendre l’intelligence artificielle</h2><div className="my-5 h-2.5 rounded-full bg-white/15"><div className="h-full rounded-full bg-ice transition-all duration-700" style={{width:`${done*20}%`}}/></div><div className="flex flex-wrap items-center justify-between gap-3"><span>{done} leçons sur 5 validées</span><Link className="btn !bg-white !text-ink" href={`/lecon/${lessons[now].id}`}>{done?"Continuer":"Commencer"}<ArrowRight size={18}/></Link></div></div>
<ol className="mt-6 grid gap-4 md:grid-cols-2">{lessons.map((l,i)=>{const open=i===0||wins[i]||wins[i-1],I=icons[i];const body=<><div className="flex items-start justify-between"><span className={`rounded-2xl p-3 ${open?"bg-lilac text-violet":"bg-ink/10"}`}><I size={30}/></span><span className="flex items-center gap-1 text-sm font-bold">{wins[i]?<><Check size={16}/>Validée</>:open?"Disponible":<><Lock size={16}/>Verrouillée</>}</span></div><p className="mt-5 text-sm font-bold text-violet">Leçon {i+1} · environ 5 min</p><h3 className="my-1 text-xl">{l.titre}</h3><ul className="mt-3 space-y-1 text-sm text-muted">{l.blocs.slice(0,3).map(b=><li key={b.h}>{b.h}</li>)}</ul></>;
return <li key={l.id} className={`rise ${i===0?"md:col-span-2":""}`} style={{animationDelay:`${i*.07}s`}}>{open?<Link href={`/lecon/${l.id}`} className="card block h-full">{body}</Link>:<div className="card h-full opacity-60">{body}</div>}</li>})}</ol></>}

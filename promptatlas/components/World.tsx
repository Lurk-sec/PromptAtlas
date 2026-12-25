"use client";
import {useEffect,useState} from "react";
import {Check,Lock} from "lucide-react";
import Link from "next/link";
import {lessons} from "@/lib/lessons";
import {read,passed,type P} from "@/lib/progress";
export default function World(){const [p,setP]=useState<P>({});useEffect(()=>setP(read()),[]);
return <ol className="space-y-3">{lessons.map((l,i)=>{const win=passed(p[l.id],4),open=i===0||win||passed(p[lessons[i-1].id],4);const body=<><span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-b-4 border-violet/40 text-xl font-extrabold ${win?"bg-gold":open?"bg-mint":"bg-ink/10"}`}>{win?<Check/>:open?i+1:<Lock size={20}/>}</span><span><strong className="block">{l.titre}</strong><span className="text-sm text-muted">{win?"Validée":open?"Gratuite":"Validez la leçon précédente"}</span></span></>;
return <li key={l.id}>{open?<Link href={`/lecon/${l.id}`} className="card flex items-center gap-4">{body}</Link>:<div className="card flex items-center gap-4 opacity-60">{body}</div>}</li>})}</ol>}

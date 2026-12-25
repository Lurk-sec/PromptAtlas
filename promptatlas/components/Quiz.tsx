"use client";
import {useState} from "react";
import type {Q} from "@/lib/learn";

import {save,passed} from "@/lib/progress";
export default function Quiz({qs,id,onDone}:{qs:Q[];id:string;onDone?:()=>void}){
const [i,setI]=useState(0),[pick,setPick]=useState<number|null>(null),[score,setScore]=useState(0),[end,setEnd]=useState(false),[saved,setSaved]=useState(true);
const next=()=>{if(i+1<qs.length){setI(i+1);setPick(null);return}
setSaved(save(id,score));setEnd(true);onDone?.()};
if(end)return <div className="card rise" role="status"><p className="text-2xl font-extrabold">{score}/{qs.length} {passed(score,qs.length)?"Réussi !":"Encore un essai ?"}</p>{!saved&&<p>Votre navigateur n’a pas pu enregistrer ce score.</p>}<button className="btn mt-4" onClick={()=>{setI(0);setPick(null);setScore(0);setEnd(false)}}>Recommencer</button></div>;
const x=qs[i];
return <div key={i} className="card rise"><p className="text-sm text-muted">Question {i+1} sur {qs.length}</p><h3 className="my-3 text-xl">{x.q}</h3><div className="grid gap-2">{x.o.map((o,n)=><button key={o} disabled={pick!==null} onClick={()=>{setPick(n);if(n===x.a)setScore(score+1)}} className={`rounded-xl border p-3 text-left font-bold ${pick!==null&&n===x.a?"border-violet bg-violet text-white":pick===n?"border-ice bg-ice/30":"border-violet/20"}`}>{o}</button>)}</div>
{pick!==null&&<div role="status"><p className="my-3">{pick===x.a?"Bonne réponse.":"Pas tout à fait."} {x.why}</p><button className="btn" onClick={next}>{i+1<qs.length?"Question suivante":"Voir mon score"}</button></div>}</div>}

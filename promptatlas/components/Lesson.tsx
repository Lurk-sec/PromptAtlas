"use client";
import {useContext,useState} from "react";
import {Top,option,Key,Feedback,Result} from "./Play";

import {Report} from "./Energy";
import {Network} from "lucide-react";
import Link from "next/link";
import type {Lesson as L} from "@/lib/lessons";
import {save,passed} from "@/lib/progress";
export default function Lesson({l}:{l:L}){
const [i,setI]=useState(-1),[ask,setAsk]=useState(false),[ans,setAns]=useState<number[]>([]),[done,setDone]=useState(false),[score,setScore]=useState(0),[ok,setOk]=useState(true);
const report=useContext(Report);
const n=l.blocs.length,old=<progress className="mb-6 h-3 w-full accent-violet" max={n} value={i<0?0:i+(done?1:0)} aria-label="Avancement de la leçon"/>;
if(i<0)return <div className="rise"><div className="night p-8"><p className="font-bold text-ice">Monde 1 · environ 5 minutes</p><h1 className="my-4 text-3xl sm:text-4xl">{l.titre}</h1><p className="text-lg text-white/85">{l.intro}</p></div><h2 className="mt-8 mb-3 text-xl">Au programme</h2><ol className="card divide-y divide-ink/10 !py-2">{l.blocs.map((b,k)=><li key={b.h} className="flex items-center gap-4 py-3"><Key n={k+1}/><span className="font-bold">{b.h}</span></li>)}</ol><button className="btn mt-6 w-full" onClick={()=>setI(0)}>Commencer la leçon</button></div>;
if(i>=n){const win=passed(score,n);return <div><Result win={win} score={score} total={n}><div className="flex flex-wrap justify-center gap-3"><Link className="btn !bg-white !text-ink" href="/academie">Retour au parcours</Link><button className="font-bold underline" onClick={()=>location.reload()}>Refaire</button></div></Result>{!ok&&<p>Ce navigateur n’a pas enregistré le score.</p>}<div className="card mt-5"><h3 className="text-lg">À retenir</h3><ul className="mt-3 list-disc space-y-2 pl-5">{l.resume.map(r=><li key={r}>{r}</li>)}</ul></div></div>}
const x=l.blocs[i],e=x.ex;
const mix=e.o.map((_,k)=>k).sort((a,b)=>(a*7+3)%11-(b*7+3)%11);
const full=e.k==="c"?ans.length>0:e.o.every((_,k)=>ans[k]!==undefined);
const good=e.k==="c"?ans.length===e.ok!.length&&ans.every(k=>e.ok!.includes(k)):e.o.every((_,k)=>ans[k]===k);
const tap=(k:number)=>setAns(e.k==="o"?(ans.includes(k)?ans:[...ans,k]):e.ok!.length===1?[k]:ans.includes(k)?ans.filter(v=>v!==k):[...ans,k]);
const next=()=>{if(i+1===n)setOk(save(l.id,score));setI(i+1);setAsk(false);setAns([]);setDone(false)};
return <div><Top step={i+(done?1:0)} total={n} label={`Chapitre ${i+1} sur ${n} · ${ask?"Exercice":"Explication"}`}/>{!ask?<section key={i} className="card rise"><h2 className="mb-4 text-2xl">{x.h}</h2><p className="text-lg leading-8">{x.p}</p>{x.schema&&<ol className="my-5 flex flex-wrap items-center gap-2">{x.schema.map((s,k)=><li key={s} className="rise rounded-xl bg-glacier px-4 py-3 font-bold" style={{animationDelay:`${k*.15}s`}}>{k+1}. {s}</li>)}</ol>}{x.exemple&&<p className="mt-4 rounded-2xl bg-mint p-4"><strong>Exemple : </strong>{x.exemple}</p>}<button className="btn mt-6 w-full" onClick={()=>setAsk(true)}>À vous de jouer</button></section>
:<section key={"q"+i} className="card rise"><h2 className="mb-1 text-xl">{e.q}</h2><p className="mb-4 text-muted">{e.k==="o"?"Touchez les étapes dans l’ordre.":e.k==="a"?"Choisissez la bonne correspondance.":e.ok!.length>1?"Plusieurs réponses.":"Une seule réponse."}</p>
<div className="grid gap-3">{e.k==="a"?e.o.map((t,k)=><label key={t} className="font-bold">{t}<select disabled={done} className="field mt-1" value={ans[k]??""} onChange={v=>{const a=[...ans];a[k]=Number(v.target.value);setAns(a)}}><option value="" disabled>Choisir…</option>{mix.map(d=><option key={d} value={d}>{e.d![d]}</option>)}</select></label>)
:(e.k==="o"?mix:e.o.map((_,k)=>k)).map(k=><button key={k} disabled={done} aria-pressed={ans.includes(k)} onClick={()=>tap(k)} className={option(ans.includes(k),done&&e.k==="c"&&e.ok!.includes(k),done&&!good&&ans.includes(k))}><Key n={e.k==="o"?(ans.includes(k)?ans.indexOf(k)+1:"·"):String.fromCharCode(65+k)}/>{e.o[k]}</button>)}</div>
{done?<Feedback good={good} next={next}>{!good&&<p className="mb-2 font-bold">Réponse attendue : {e.k==="a"?e.o.map((t,k)=>`${t} → ${e.d![k]}`).join(" ; "):e.k==="o"?e.o.join(" → "):e.ok!.map(k=>e.o[k]).join(" ; ")}</p>}<p>{e.why}</p></Feedback>:<div className="mt-5 flex gap-3"><button className="btn flex-1 disabled:opacity-40" disabled={!full} onClick={()=>{setDone(true);report(`${l.id}.${i}`,e.k==="c"?[...ans].sort((a,b)=>a-b):ans);if(good)setScore(score+1)}}>Vérifier</button><button className="font-bold underline" onClick={()=>setAns([])}>Effacer</button><button className="font-bold underline" onClick={()=>{setAsk(false);setAns([])}}>Relire</button></div>}</section>}</div>}

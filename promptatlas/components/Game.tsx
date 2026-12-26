"use client";
import {useContext,useEffect,useState} from "react";
import Gate,{Report,Bar} from "./Energy";
import {Top,option,Key,Feedback,Result} from "./Play";
import {Trophy,Footprints,X,Check,Lock,Crown,CircleHelp,PenLine,Search,Swords,Flag} from "lucide-react";
import Link from "next/link";
import Stats from "./Stats";
import {steps,type Step} from "@/lib/path";
import {stats,save,passed} from "@/lib/progress";
const icons:Record<string,typeof X>={quiz:CircleHelp,"vrai-faux":Check,builder:PenLine,detective:Search,battle:Swords,mission:Flag};
function Level({step,quit}:{step:Step;quit:()=>void}){
const [i,setI]=useState(0),[sel,setSel]=useState<number[]>([]),[checked,setChecked]=useState(false),[score,setScore]=useState(0),[end,setEnd]=useState(false),[ok,setOk]=useState(true);
const report=useContext(Report);
const x=step.ex[i],multi=x.ok.length>1,good=sel.length===x.ok.length&&sel.every(n=>x.ok.includes(n));
const next=()=>{if(i+1<step.ex.length){setI(i+1);setSel([]);setChecked(false)}else{setOk(save(step.id,score));setEnd(true)}};
if(end){const win=passed(score,step.ex.length);return <div className="mx-auto max-w-xl"><Result win={win} score={score} total={step.ex.length}><button className="btn !bg-white !text-ink" onClick={quit}>Retour au parcours</button></Result>{!ok&&<p>Score non enregistré par ce navigateur.</p>}</div>}
return <div className="mx-auto max-w-xl"><Top step={i+(checked?1:0)} total={step.ex.length} quit={quit} label={step.titre}/><div key={i} className="rise">{x.ctx&&<p className="card mb-4 !bg-glacier">{x.ctx}</p>}<h2 className="text-2xl">{x.t}</h2><p className="mb-5 text-muted">{multi?"Sélectionnez toutes les bonnes cartes.":"Choisissez une carte."}</p>
<div className="grid gap-3">{x.o.map((o,n)=><button key={o} aria-pressed={sel.includes(n)} disabled={checked} onClick={()=>setSel(!multi?[n]:sel.includes(n)?sel.filter(v=>v!==n):[...sel,n])} className={option(sel.includes(n),checked&&x.ok.includes(n),checked&&sel.includes(n)&&!x.ok.includes(n))}><Key n={String.fromCharCode(65+n)}/>{o}</button>)}</div>
{x.build&&<div className="night mt-5 p-5"><p className="text-sm font-bold text-ice">Votre prompt</p><p aria-live="polite">{sel.map(n=>x.o[n]).join(" ")||"Ajoutez des blocs."}</p></div>}
{checked?<Feedback good={good} next={next}>{x.why}</Feedback>:<button className="btn mt-6 w-full disabled:opacity-40" disabled={!sel.length} onClick={()=>{setChecked(true);report(`${step.id}.${i}`,[...sel].sort((a,b)=>a-b));if(good)setScore(score+1)}}>Vérifier</button>}</div></div>}
export default function Game(){
const [s,setS]=useState<ReturnType<typeof stats>>({p:{},streak:0,today:false,xp:0}),[cur,setCur]=useState<Step|null>(null);
useEffect(()=>setS(stats()),[cur]);
if(cur)return <Gate key={cur.id} free={cur.id==="quiz-0"}><Level step={cur} quit={()=>setCur(null)}/></Gate>;
const isOpen=(n:number)=>n===0||passed(s.p[steps[n].id],steps[n].ex.length)||passed(s.p[steps[n-1].id],steps[n-1].ex.length);
const now=steps.findIndex((st,n)=>isOpen(n)&&!passed(s.p[st.id],st.ex.length));
const units=[["Unité 1","Les fondations",0,4],["Unité 2","Parler à l’IA",4,7],["Unité 3","Vers le sommet",7,10]] as const;
const shift=["","translate-x-16","","-translate-x-16"];
return <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]"><aside className="lg:order-2 lg:sticky lg:top-36"><Bar/><Stats s={s}/></aside><div>{units.map(([u,t,a,b])=><section key={u} className="mb-10"><div className="night p-6"><p className="text-sm font-bold text-ice">{u}</p><h2 className="text-2xl">{t}</h2><p className="text-sm">{steps.slice(a,b).filter(x=>passed(s.p[x.id],x.ex.length)).length} sur {b-a} étapes réussies</p></div><ol className="flex flex-col items-center pt-6">{steps.slice(a,b).map((st,k)=>{const n=a+k,done=passed(s.p[st.id],st.ex.length),open=isOpen(n),I=icons[st.id.replace(/-\d+$/,"")];return <li key={st.id} className="flex flex-col items-center">{k>0&&<span aria-hidden className="my-2 h-7 border-l-4 border-dotted border-violet/30"/>}<button disabled={!open} onClick={()=>setCur(st)} className={`${shift[k%4]} flex w-64 items-center gap-3 rounded-full border border-ink/10 bg-white p-2 pr-5 text-left transition-transform hover:scale-105 disabled:opacity-55 ${n===now?"ring-4 ring-violet":""}`}><span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-b-4 border-ink/20 ${done?"bg-violet text-white":open?st.color:"bg-ink/10"}`}>{done?<Check size={28}/>:open?<I size={28}/>:<Lock size={22}/>}</span><span><b className="block text-sm leading-tight">{st.titre}</b><span className="text-xs text-muted">{done?"Réussi":open?`${st.ex.length} exercices · ${st.ex.length*10} XP`:"Verrouillé"}</span></span></button></li>})}</ol></section>)}
<div className="grid gap-4 sm:grid-cols-2">{["Automatiser des tâches","Agents IA"].map(t=><Link key={t} href="/pricing" className="card flex items-center gap-4"><Crown className="text-violet"/><span><b className="block">{t}</b><span className="text-sm text-muted">Premium, en préparation</span></span></Link>)}</div></div></div>}

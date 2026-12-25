"use client";
import {useEffect,useState} from "react";
import {Trophy,Footprints,X,Check,Lock,Crown,CircleHelp,PenLine,Search,Swords,Flag} from "lucide-react";
import Link from "next/link";
import Stats from "./Stats";
import {steps,type Step} from "@/lib/path";
import {stats,save,passed} from "@/lib/progress";
const icons:Record<string,typeof X>={quiz:CircleHelp,"vrai-faux":Check,builder:PenLine,detective:Search,battle:Swords,mission:Flag};
function Level({step,quit}:{step:Step;quit:()=>void}){
const [i,setI]=useState(0),[sel,setSel]=useState<number[]>([]),[checked,setChecked]=useState(false),[score,setScore]=useState(0),[end,setEnd]=useState(false),[ok,setOk]=useState(true);
const x=step.ex[i],multi=x.ok.length>1,good=sel.length===x.ok.length&&sel.every(n=>x.ok.includes(n));
const next=()=>{if(i+1<step.ex.length){setI(i+1);setSel([]);setChecked(false)}else{setOk(save(step.id,score));setEnd(true)}};
if(end){const win=passed(score,step.ex.length);return <div className="card pop mx-auto max-w-md text-center" role="status"><p className="text-6xl" aria-hidden>{win?<Trophy className="mx-auto" size={48}/>:<Footprints className="mx-auto" size={48}/>}</p><h2 className="my-3 text-2xl">{win?"Étape réussie !":"Presque au sommet"}</h2><p className="mb-4 font-bold">{score}/{step.ex.length} bonnes réponses</p>{!ok&&<p>Score non enregistré par ce navigateur.</p>}<button className="btn" onClick={quit}>Retour au parcours</button></div>}
return <div className="mx-auto max-w-xl"><div className="mb-4 flex items-center gap-3"><button onClick={quit} className="font-bold" aria-label="Quitter l’étape"><X/></button><progress className="h-3 w-full accent-violet" value={i+(checked?1:0)} max={step.ex.length} aria-label="Avancement"/></div>
<div key={i} className="rise">{x.ctx&&<p className="mb-3 rounded-2xl bg-glacier p-4">{x.ctx}</p>}<h2 className="mb-4 text-xl">{x.t}</h2>
<div className="grid gap-3">{x.o.map((o,n)=><button key={o} aria-pressed={sel.includes(n)} disabled={checked} onClick={()=>setSel(!multi?[n]:sel.includes(n)?sel.filter(v=>v!==n):[...sel,n])} className={`rounded-2xl border-2 border-b-4 p-4 text-left font-bold transition-transform active:translate-y-1 ${checked&&x.ok.includes(n)?"pop border-violet bg-mint":sel.includes(n)?(checked?"shake border-orange bg-orange/40":"border-violet bg-lilac/40"):"border-violet/20 bg-white"}`}>{o}</button>)}</div>
{x.build&&<p className="mt-4 rounded-2xl border-2 border-dashed border-violet/40 p-4" aria-live="polite">{sel.map(n=>x.o[n]).join(" ")||"Votre prompt apparaîtra ici."}</p>}
{checked?<div role="status" className={`mt-4 rounded-2xl p-4 ${good?"bg-mint":"bg-orange/40"}`}><p className="mb-3 font-bold">{good?"Bravo ! +10 XP au meilleur score. ":"Pas tout à fait. "}{x.why}</p><button className="btn" onClick={next}>Continuer</button></div>:<button className="btn mt-4 w-full disabled:opacity-40" disabled={!sel.length} onClick={()=>{setChecked(true);if(good)setScore(score+1)}}>Vérifier</button>}</div></div>}
export default function Game(){
const [s,setS]=useState<ReturnType<typeof stats>>({p:{},streak:0,today:false,xp:0}),[cur,setCur]=useState<Step|null>(null);
useEffect(()=>setS(stats()),[cur]);
if(cur)return <Level step={cur} quit={()=>setCur(null)}/>;
const shift=["translate-x-0","translate-x-14","translate-x-20","translate-x-14","translate-x-0","-translate-x-14","-translate-x-20","-translate-x-14"];
return <div className="mx-auto max-w-md"><Stats s={s}/><ol className="flex flex-col items-center gap-6">{steps.map((st,n)=>{const done=passed(s.p[st.id],st.ex.length),open=done||n===0||passed(s.p[steps[n-1].id],steps[n-1].ex.length);return <li key={st.id} className={`rise text-center ${shift[n%8]}`} style={{animationDelay:`${n*.05}s`}}><button disabled={!open} onClick={()=>setCur(st)} aria-label={`${st.titre}${open?"":", verrouillée"}`} className={`h-20 w-20 rounded-full border-b-8 border-violet/40 text-3xl font-extrabold transition-transform hover:scale-105 active:translate-y-1 ${open?st.color:"bg-ink/10"} ${open&&!done?"ring-4 ring-violet ring-offset-4":""}`}>{done?<Check className="mx-auto" size={32}/>:open?(()=>{const I=icons[st.id.replace(/-\d+$/,"")];return <I className="mx-auto" size={30}/>})():<Lock className="mx-auto" size={26}/>}</button><p className="mt-2 text-sm font-bold">{st.titre}</p></li>})}
{["Automatiser des tâches","Agents IA"].map(t=><li key={t} className="text-center"><Link href="/pricing" className="flex h-20 w-20 items-center justify-center rounded-full border-b-8 border-orange bg-gold text-3xl" aria-label={`${t}, étape Premium en préparation`}><Crown size={30}/></Link><p className="mt-2 text-sm font-bold">{t}<br/><span className="text-muted">Premium, en préparation</span></p></li>)}</ol></div>}

"use client";
import {createContext,useCallback,useContext,useEffect,useState} from "react";
import {createPortal} from "react-dom";
import Link from "next/link";
import {Zap,Infinity as Inf} from "lucide-react";
import {supabase} from "@/lib/supabase";
type S={energy:number;premium:boolean;next_in:number|null;at:number;ok?:boolean};
type C={s:S|null;guest:boolean;left:number;failed:boolean;call:(fn:string,args?:object)=>Promise<S|null>};
const Ctx=createContext<C>({s:null,guest:true,left:0,failed:false,call:async()=>null});
export const Report=createContext<(q:string,a:number[])=>void>(()=>{});
export function EnergyProvider({children}:{children:React.ReactNode}){
const [s,setS]=useState<S|null>(null),[guest,setGuest]=useState(true),[now,setNow]=useState(0),[failed,setFailed]=useState(false);
const call=useCallback(async(fn:string,args?:object)=>{const r=await supabase.rpc(fn,args);if(r.error){setFailed(true);return null}const v={...r.data,at:Date.now()} as S;setFailed(false);setS(v);setNow(v.at);return v},[]);
useEffect(()=>{const {data}=supabase.auth.onAuthStateChange((_,x)=>{setGuest(!x);if(x)setTimeout(()=>call("energy_state"),0);else setS(null)});const t=setInterval(()=>setNow(Date.now()),1000);return ()=>{data.subscription.unsubscribe();clearInterval(t)}},[call]);
const left=s?.next_in?Math.max(0,Math.ceil(s.next_in-(now-s.at)/1000)):0;
useEffect(()=>{if(s?.next_in&&left===0)call("energy_state")},[left,s,call]);
return <Ctx.Provider value={{s,guest,left,failed,call}}>{children}</Ctx.Provider>}
const time=(n:number)=>`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;
const Bolts=({n}:{n:number})=><span className="flex gap-0.5" aria-hidden>{[0,1,2,3,4].map(i=><Zap key={i} size={18} className={i<n?"fill-violet text-violet":"text-ink/25"}/>)}</span>;
export function Chip(){const {s,guest,left}=useContext(Ctx);
return <Link href={guest?"/signup":"/progression"} className="flex items-center gap-1.5 rounded-xl border border-violet/25 bg-white px-3 py-2" aria-label={guest?"Énergie : créez un compte":s?.premium?"Énergie illimitée":`${s?.energy??"…"} énergies sur 5`}><Zap size={18} className="fill-violet text-violet"/>{guest?<span>—/5</span>:s?.premium?<Inf size={18}/>:<span key={s?.energy} className="pop">{s?.energy??"…"}/5{left>0&&<small className="ml-1 text-muted">{time(left)}</small>}</span>}</Link>}
export function Bar(){const {s,guest,left,failed}=useContext(Ctx);
return <div className="card mb-6 !p-4" role="status"><div className="flex flex-wrap items-center justify-between gap-3"><strong>Énergie</strong>{guest?<><Bolts n={0}/><Link href="/signup" className="text-sm font-bold text-violet underline">Créer un compte pour recevoir 5 énergies</Link></>:failed?<span>Énergie indisponible</span>:!s?<span>Chargement…</span>:s.premium?<span className="flex items-center gap-2 font-bold text-violet"><Inf/>Illimitée, Premium</span>:<><span key={s.energy} className="pop flex items-center gap-2"><Bolts n={s.energy}/><b>{s.energy}/5</b></span><span className="text-sm">{left?`+1 dans ${time(left)}`:"Au maximum"}</span></>}</div><p className="mt-2 text-sm text-muted">Une erreur coûte 1 énergie. Recharge : 1 toutes les 30 minutes.</p></div>}
export default function Gate({free,children}:{free?:boolean;children:React.ReactNode}){
const {s,left,call}=useContext(Ctx);
const [id]=useState(()=>crypto.randomUUID()),[mode,setMode]=useState<"wait"|"guest"|"play"|"empty"|"error">("wait"),[logged,setLogged]=useState(false);
const start=useCallback(async()=>{const {data}=await supabase.auth.getSession();if(!data.session){setMode(free?"play":"guest");return}setLogged(true);const v=await call("start_attempt",{p_attempt:id});setMode(!v?"error":v.ok?"play":"empty")},[id,free,call]);
useEffect(()=>{start()},[start]);
const report=useCallback((q:string,a:number[])=>{if(logged)call("submit_answer",{p_attempt:id,p_question:q,p_answer:a.join()})},[id,logged,call]);
if(mode==="wait")return <p role="status" className="py-10 text-center">Chargement…</p>;
if(mode==="error")return <div className="card text-center"><p className="mb-4">Impossible de vérifier votre énergie.</p><button className="btn" onClick={start}>Réessayer</button></div>;
if(mode==="guest")return <div className="card mx-auto max-w-md text-center"><Zap className="mx-auto text-violet" size={44}/><h2 className="my-3 text-2xl">Créez votre compte gratuit</h2><p className="mb-5 text-muted">Vous recevrez 5 énergies pour continuer le parcours.</p><Link className="btn" href="/signup">S’inscrire</Link><Link className="mt-3 block underline" href="/login">J’ai déjà un compte</Link></div>;
if(mode==="empty")return createPortal(<div role="dialog" aria-modal="true" aria-label="Énergie épuisée" className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-5"><div className="card pop w-full max-w-md text-center"><Zap className="mx-auto text-ink/30" size={52}/><h2 className="my-3 text-2xl">Plus d’énergie</h2><p className="text-lg font-bold">{left?`Prochaine énergie dans ${time(left)}`:"Énergie rechargée"}</p><p className="my-4 text-muted">Premium, 3,99 € par mois : énergie illimitée et aucune attente. Le paiement n’est pas encore actif.</p>{s&&s.energy>0?<button className="btn w-full" onClick={start}>Commencer</button>:<Link className="btn w-full" href="/pricing">Découvrir Premium</Link>}<Link href="/academie" className="mt-3 block underline">Retour à l’Académie</Link></div></div>,document.body);
return <Report.Provider value={report}>{!logged&&<p className="mx-auto mb-4 max-w-2xl rounded-xl bg-lilac p-3 text-center text-sm font-bold">Mode découverte : sans compte, aucune énergie n’est comptée.</p>}{logged&&<div className="mx-auto max-w-2xl"><Bar/></div>}{children}</Report.Provider>}

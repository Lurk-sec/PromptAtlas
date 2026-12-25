"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {createPortal} from "react-dom";
import {X,ArrowLeft,Maximize2} from "lucide-react";
import {categories,tools,guides} from "@/lib/data";
type Item=[string,string];
const branches:{n:string;c:string;kids:Item[]}[]=[
{n:"Académie",c:"#BCDCEF",kids:["IA","LLM","Neurones","Apprentissage","Agents"].map((t,i)=>[t,i?"/academie":"/lecon/m1-1"])},
{n:"Jeux",c:"#C9B8FF",kids:["Construire un prompt","Détective IA","Duel de prompts","Mission IA","Quiz IA","Vrai ou faux"].map(t=>[t,"/jeux"])},
{n:"Prompts",c:"#F2D58E",kids:categories.map(c=>[c,`/prompts?category=${encodeURIComponent(c)}`])},
{n:"Outils IA",c:"#F6D3C2",kids:tools.map(t=>[t[0],"/tools"])},
{n:"Guides",c:"#B9E4D8",kids:guides.map(g=>[g[1],`/guides#${g[0]}`])},
{n:"Mon espace",c:"#FFFFFF",kids:[["Ma progression","/progression"],["Tarifs","/pricing"],["Connexion","/login"],["À propos","/about"],["Contact","/contact"]]}];
const at=(cx:number,cy:number,r:number,a:number)=>({x:Math.round(cx+r*Math.cos(a)),y:Math.round(cy+r*Math.sin(a))});
const nodes=branches.map((b,i)=>{const a=-Math.PI/2+i*Math.PI/3,p=at(400,300,185,a);return {...b,...p,pts:b.kids.map((k,j)=>({k,...at(p.x,p.y,j%2?62:88,a-2.3+j*4.6/(b.kids.length-1))}))}});
const stars=Array.from({length:110},(_,i)=>({x:(i*137.5)%800,y:(i*89.3+i*i*7)%600,r:i%9===0?1.8:.8}));
function Sky({sel,pick,labels}:{sel:number|null;pick?:(i:number)=>void;labels?:boolean}){
const f=sel===null?null:nodes[sel];
return <svg viewBox="0 0 800 600" className="h-full w-full" aria-hidden={!labels}>
{stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={i%4?.25:.55}/>)}
<g style={{transform:f?`translate(400px,300px) scale(2.5) translate(${-f.x}px,${-f.y}px)`:"none",transition:"transform .7s cubic-bezier(.23,1,.32,1)"}}>
{nodes.map((b,i)=><g key={b.n} opacity={f&&sel!==i?.15:1}>
<path d={`M400 300L${b.x} ${b.y}`} stroke={b.c} strokeOpacity=".35"/>
{b.pts.map((p,j)=>{const q=b.pts[(j+1)%b.pts.length];return <g key={p.k[0]}><path d={`M${b.x} ${b.y}L${p.x} ${p.y}${j%2?"":`L${q.x} ${q.y}`}`} fill="none" stroke={b.c} strokeOpacity=".22" strokeWidth=".7"/><circle cx={p.x} cy={p.y} r="4" fill={b.c}/>{labels&&sel===i&&<a href={p.k[1]}><text x={p.x} y={p.y+13} textAnchor="middle" fontSize="7.5" fill="#fff">{p.k[0]}</text></a>}</g>})}
<g role={labels?"button":undefined} tabIndex={labels?0:undefined} onClick={()=>pick?.(i)} onKeyDown={e=>{if(e.key==="Enter")pick?.(i)}} className="cursor-pointer"><circle cx={b.x} cy={b.y} r="30" fill="transparent"/><circle cx={b.x} cy={b.y} r="11" fill={b.c}/>{labels&&<text x={b.x} y={b.y+28} textAnchor="middle" fontSize={sel===i?9:19} fontWeight="700" fill="#fff">{b.n}</text>}</g></g>)}
<circle cx="400" cy="300" r="18" fill="#47348A" stroke="#fff" strokeWidth="2" opacity={f?.2:1}/></g></svg>}
export default function Galaxy(){
const [open,setOpen]=useState(false),[sel,setSel]=useState<number|null>(null);
const close=()=>{setOpen(false);setSel(null)};
useEffect(()=>{if(!open)return;document.body.style.overflow="hidden";const k=(e:KeyboardEvent)=>{if(e.key==="Escape")close()};addEventListener("keydown",k);return ()=>{document.body.style.overflow="";removeEventListener("keydown",k)}},[open]);
return <><button onClick={()=>setOpen(true)} className="group block w-full" aria-label="Explorer la carte du site"><span className="drift block aspect-[4/3]"><Sky sel={null}/></span><span className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-ice"><Maximize2 size={16}/>Touchez la galaxie pour explorer</span></button>
{open&&createPortal(<div role="dialog" aria-modal="true" aria-label="Carte du site" className="zoomin fixed inset-0 z-50 flex flex-col bg-ink text-white">
<div className="flex justify-between p-4"><button onClick={()=>setSel(null)} className={`flex items-center gap-2 p-2 font-bold ${sel===null?"invisible":""}`}><ArrowLeft/>Toute la carte</button><button onClick={close} className="p-2" aria-label="Fermer" autoFocus><X/></button></div>
<div className="min-h-0 flex-1"><Sky sel={sel} pick={setSel} labels/></div>
<div className="flex max-h-[30vh] flex-wrap justify-center gap-2 overflow-y-auto p-4">{sel===null?nodes.map((b,i)=><button key={b.n} onClick={()=>setSel(i)} className="rounded-xl border border-white/20 px-4 py-2 font-bold">{b.n}</button>):nodes[sel].kids.map(([t,h])=><Link key={t} href={h} onClick={close} className="rounded-xl bg-white/10 px-4 py-2 font-bold">{t}</Link>)}</div></div>,document.body)}</>}

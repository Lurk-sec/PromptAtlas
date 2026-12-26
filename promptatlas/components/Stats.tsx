import {Footprints,Mountain,Flame,Trophy,Zap,Target,Check} from "lucide-react";
import type {stats} from "@/lib/progress";
export default function Stats({s}:{s:ReturnType<typeof stats>}){
const tiles=[[Zap,`${s.xp}`,"XP"],[Flame,`${s.streak} j`,"Série"],[Target,s.today?"1/1":"0/1","Objectif"]] as const;
const badges=[[Footprints,"Premier pas",Object.keys(s.p).length>0],[Mountain,"100 XP",s.xp>=100],[Flame,"3 jours",s.streak>=3],[Trophy,"200 XP",s.xp>=200]] as const;
return <div className="card mb-6 !p-5"><h2 className="mb-4 text-lg">Votre activité</h2>
<dl className="grid grid-cols-3 divide-x divide-ink/10 rounded-2xl border border-ink/10 text-center">{tiles.map(([I,v,l])=><div key={l} className="px-2 py-3"><I className="mx-auto text-violet" size={18} aria-hidden/><dd className="mt-1 text-xl font-extrabold">{v}</dd><dt className="text-xs text-muted">{l}</dt></div>)}</dl>
<div className="mt-5 mb-3 flex justify-between text-sm"><b>Badges</b><span className="text-muted">{badges.filter(b=>b[2]).length}/{badges.length}</span></div>
<ul className="grid grid-cols-4 gap-2 text-center text-xs">{badges.map(([I,n,on])=><li key={n}><span className={`relative mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl ${on?"pop bg-violet text-white":"border border-dashed border-ink/20 text-muted"}`}><I size={22} aria-hidden/>{on&&<Check size={14} className="absolute -right-1 -bottom-1 rounded-full bg-ice p-0.5 text-ink" aria-hidden/>}</span><span className={on?"font-bold":"text-muted"}>{n}</span><span className="sr-only">{on?" obtenu":" verrouillé"}</span></li>)}</ul></div>}

import {Footprints,Mountain,Flame,Trophy} from "lucide-react";
import type {stats} from "@/lib/progress";
export default function Stats({s}:{s:ReturnType<typeof stats>}){
const badges=[[Footprints,"Premier pas",Object.keys(s.p).length>0],[Mountain,"100 XP",s.xp>=100],[Flame,"3 jours de suite",s.streak>=3],[Trophy,"200 XP",s.xp>=200]] as const;
return <div className="card mb-6"><div className="flex justify-between text-center font-extrabold"><p className="rounded-xl bg-gold px-3 py-2">{s.xp} XP</p><p className="rounded-xl bg-orange px-3 py-2">Série : {s.streak} j</p><p className="rounded-xl bg-mint px-3 py-2">Objectif du jour {s.today?"atteint":"0/1"}</p></div>
<ul className="mt-4 grid grid-cols-4 gap-2 text-center text-sm">{badges.map(([I,n,on])=><li key={n} className={on?"pop":"opacity-30 grayscale"}><I className="mx-auto mb-2 text-violet" size={26} aria-hidden/>{n}<span className="sr-only">{on?" obtenu":" verrouillé"}</span></li>)}</ul></div>}

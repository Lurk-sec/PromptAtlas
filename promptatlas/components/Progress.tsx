"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import Stats from "./Stats";
import {Bar} from "./Energy";
import {stats,passed} from "@/lib/progress";
import {courses} from "@/lib/learn";
import {steps} from "@/lib/path";
import {lessons} from "@/lib/lessons";
export default function Progress(){
const [s,setS]=useState<ReturnType<typeof stats>>({p:{},streak:0,today:false,xp:0});useEffect(()=>setS(stats()),[]);
const rows=[...lessons.map(l=>[l.id,l.titre,l.blocs.length,`/lecon/${l.id}`] as const),...courses.map(c=>[c.id,c.titre,c.quiz.length,`/academie/${c.id}`] as const),...steps.map(x=>[x.id,x.titre,x.ex.length,"/jeux"] as const)];
const done=rows.filter(([id,,t])=>passed(s.p[id],t)).length;
return <><div className="mt-4"><Bar/><Stats s={s}/></div><p className="mb-2 font-bold">{done} étapes réussies sur {rows.length}</p><progress className="h-3 w-full accent-violet" max={rows.length} value={done} aria-label="Progression globale"/>
<ul className="card mt-4 divide-y divide-violet/10">{rows.map(([id,t,total,href])=><li key={id} className="flex justify-between gap-3 py-3"><Link className="link" href={href}>{t}</Link><span>{s.p[id]===undefined?"À faire":`${s.p[id]}/${total}`}</span></li>)}</ul></>}

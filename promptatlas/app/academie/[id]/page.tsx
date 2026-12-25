import Link from "next/link";
import {notFound} from "next/navigation";
import Quiz from "@/components/Quiz";
import {courses} from "@/lib/learn";
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const c=courses.find(x=>x.id===id);if(!c)notFound();
return <article className="mx-auto max-w-2xl"><Link className="underline" href="/academie">Retour à l’Académie</Link><p className="mt-4 font-bold text-violet">{c.niveau}</p><h1 className="mb-5 text-4xl">{c.titre}</h1>{c.texte.map(t=><p key={t} className="mb-4 text-lg">{t}</p>)}
<ol className="my-6 flex flex-wrap items-center gap-2" aria-label="Schéma">{c.schema.map((s,i)=><li key={s} className="rise rounded-xl bg-violet px-4 py-3 font-bold text-white" style={{animationDelay:`${i*.15}s`}}>{i+1}. {s}</li>)}</ol>
<h2 className="text-2xl">Exemple</h2><p className="card my-3">{c.exemple}</p><h2 className="text-2xl">Exercice</h2><p className="card my-3">{c.exercice}</p><h2 className="mt-8 mb-3 text-2xl">Quiz final</h2><Quiz key={c.id} id={c.id} qs={c.quiz}/></article>}

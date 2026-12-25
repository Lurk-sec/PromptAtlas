import Link from "next/link";
import World from "@/components/World";
import {courses} from "@/lib/learn";
export const metadata={title:"Académie IA | PromptAtlas"};
export default function Page(){return <div className="mx-auto max-w-2xl"><h1 className="text-4xl">Académie IA</h1><h2 className="mt-8 mb-1 text-2xl">Monde 1 : Comprendre l’IA</h2><p className="mb-5 text-muted">5 leçons guidées. Validez-en une (3 réponses sur 4) pour ouvrir la suivante.</p><World/>
<h2 className="mt-12 mb-3 text-2xl">Prochains sommets</h2><ul className="card space-y-2">{["Monde 2 : Maîtriser les outils IA","Monde 3 : Prompt Engineering","Monde 4 : Créer avec l’IA"].map(m=><li key={m} className="flex justify-between gap-3"><span>{m}</span><span className="text-muted">En préparation</span></li>)}</ul>
<h2 className="mt-12 mb-3 text-2xl">Fiches courtes</h2><ul className="card space-y-3">{courses.map(c=><li key={c.id}><Link className="link" href={`/academie/${c.id}`}>{c.titre}</Link></li>)}</ul></div>}

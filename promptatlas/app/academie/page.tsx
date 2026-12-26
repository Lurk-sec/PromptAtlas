import Link from "next/link";
import {Bar} from "@/components/Energy";
import World from "@/components/World";
import {courses} from "@/lib/learn";
export const metadata={title:"Académie IA | PromptAtlas"};
export default function Page(){return <div className="mx-auto max-w-4xl"><h1 className="text-4xl">Académie IA</h1><p className="mt-2 mb-6 text-muted">Validez une leçon (3 réponses sur 4) pour ouvrir la suivante.</p><Bar/><World/>
<h2 className="mt-12 mb-3 text-2xl">Prochains sommets</h2><ul className="card space-y-2">{["Monde 2 : Maîtriser les outils IA","Monde 3 : Prompt Engineering","Monde 4 : Créer avec l’IA"].map(m=><li key={m} className="flex justify-between gap-3"><span>{m}</span><span className="text-muted">En préparation</span></li>)}</ul>
<h2 className="mt-12 mb-3 text-2xl">Fiches courtes</h2><ul className="card space-y-3">{courses.map(c=><li key={c.id}><Link className="link" href={`/academie/${c.id}`}>{c.titre}</Link></li>)}</ul></div>}

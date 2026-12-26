import "@fontsource-variable/manrope";
import "./globals.css";
import Link from "next/link";
import {EnergyProvider,Chip} from "@/components/Energy";
import {Logo} from "@/components/ui";
export const metadata={title:"PromptAtlas",description:"Apprendre l’intelligence artificielle en français."};
const nav=[["Académie","/academie"],["Jeux","/jeux"],["Prompts","/prompts"],["Outils IA","/tools"],["Guides","/guides"],["Tarifs","/pricing"],["Ma progression","/progression"]];
const info=[["À propos","/about"],["Contact","/contact"],["Confidentialité","/privacy"],["Conditions","/terms"]];
const links=(l:string[][])=>l.map(([n,h])=><Link key={h} href={h} className="link whitespace-nowrap py-2">{n}</Link>);
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fr"><body><EnergyProvider>
<header className="sticky top-0 z-20 border-b border-ink/8 bg-paper/85 backdrop-blur-xl"><div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-3"><Logo/>
<div className="flex items-center gap-3 text-sm font-bold"><Chip/><Link href="/login" className="link py-2">Connexion</Link><Link href="/signup" className="rounded-xl bg-ink px-4 py-2 text-white">Inscription</Link></div>
<nav aria-label="Principale" className="mt-1 flex w-full gap-6 overflow-x-auto text-sm font-bold lg:order-none">{links(nav)}</nav></div></header>
<main className="wrap min-h-[70vh] py-8 sm:py-12">{children}</main>
<footer className="mt-16 bg-ink text-white"><div className="wrap flex flex-wrap justify-between gap-6 py-12"><p>PromptAtlas est en construction. Aucun paiement n’est demandé.</p><div className="flex flex-wrap gap-5 text-ice">{links(info)}</div></div></footer>
</EnergyProvider></body></html>}

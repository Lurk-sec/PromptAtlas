import "@fontsource-variable/manrope";
import "./globals.css";
import Link from "next/link";
import {Logo} from "@/components/ui";
export const metadata={title:"PromptAtlas",description:"An AI knowledge library for beginners."};
const nav=[["Prompts","/prompts"],["AI Tools","/tools"],["Guides","/guides"],["Pricing","/pricing"],["Login","/login"],["Signup","/signup"]];
const info=[["About","/about"],["Contact","/contact"],["Privacy","/privacy"],["Terms","/terms"]];
const links=(l:string[][])=>l.map(([n,h])=><Link key={h} href={h} className="link">{n}</Link>);
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<p className="bg-amber px-5 py-2 text-center text-sm font-bold">PromptAtlas is still being built. No payments are taken.</p>
<header className="sticky top-0 z-10 border-b border-pine/10 bg-mist/90 backdrop-blur"><nav className="wrap flex flex-wrap items-center justify-between gap-2 py-3"><Logo/><div className="flex flex-wrap gap-4 text-sm font-bold">{links(nav)}</div></nav></header>
<main className="wrap min-h-[70vh] py-8">{children}</main>
<footer className="mt-12 bg-navy text-white"><div className="wrap flex flex-wrap justify-between gap-4 py-10"><p>PromptAtlas, AI made approachable.</p><div className="flex flex-wrap gap-4">{links(info)}</div></div></footer>
</body></html>}

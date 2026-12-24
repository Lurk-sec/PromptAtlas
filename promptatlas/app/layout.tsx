import "@fontsource-variable/manrope";
import "./globals.css";
import Link from "next/link";
import {Logo} from "@/components/ui";
export const metadata={title:"PromptAtlas",description:"An AI knowledge library for beginners."};
const nav=[["Prompts","/prompts"],["AI Tools","/tools"],["Guides","/guides"],["Pricing","/pricing"],["Login","/login"],["Signup","/signup"]];
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<header className="bg-white"><nav className="wrap flex flex-wrap items-center justify-between gap-3 py-4"><Logo/><div className="flex flex-wrap gap-4 font-bold">{nav.map(([n,h])=><Link key={h} href={h} className="py-1 hover:text-blue">{n}</Link>)}</div></nav></header>
<main className="wrap min-h-[70vh] py-10">{children}</main>
<footer className="bg-navy text-white"><div className="wrap flex flex-wrap justify-between gap-4 py-8"><p>PromptAtlas, AI made approachable.</p><div className="flex gap-4">{nav.slice(0,4).map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</div></div></footer>
</body></html>}

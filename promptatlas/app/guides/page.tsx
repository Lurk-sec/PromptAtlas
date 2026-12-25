import {guides} from "@/lib/data";
export const metadata={title:"Guides | PromptAtlas"};
export default function Page(){return <div className="mx-auto max-w-2xl space-y-4"><h1 className="text-4xl">Guides pour débuter</h1>{guides.map(([s,t,c,b])=><article id={s} key={s} className="card scroll-mt-4 target:ring-2 target:ring-violet"><h2 className="text-xl">{t}</h2><p className="text-sm text-violet font-bold">{c}, 1 min de lecture</p><p className="mt-3">{b}</p></article>)}</div>}

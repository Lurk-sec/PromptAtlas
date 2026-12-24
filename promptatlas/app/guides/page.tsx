import {guides} from "@/lib/data";
export const metadata={title:"Guides | PromptAtlas"};
export default function Page(){return <div className="mx-auto max-w-2xl space-y-4"><h1 className="text-4xl">Beginner guides</h1>{guides.map(([s,t,c,b])=><article id={s} key={s} className="card scroll-mt-4 target:ring-2 target:ring-pine"><h2 className="text-xl">{t}</h2><p className="text-sm text-pine font-bold">{c}, 1 min read</p><p className="mt-3">{b}</p></article>)}</div>}

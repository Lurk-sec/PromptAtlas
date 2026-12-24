import {notFound} from "next/navigation";
const pages:Record<string,[string,string[]]>={
about:["About",["PromptAtlas is a small AI knowledge library for beginners, currently under construction.","It has no real accounts or payments yet, and its content is demonstration content."]],
contact:["Contact",["A contact address has not been set up yet. It will be published here before the site opens to the public."]],
privacy:["Privacy policy (draft)",["This demonstration has no database and does not send or store what you type in the login or signup forms.","The hosting service may keep technical logs. This draft must be completed before launch."]],
terms:["Terms of service (draft)",["This is an unfinished demonstration. Nothing is for sale.","Check AI answers before relying on them. These terms must be completed before launch."]]};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(pages).map(info=>({info}));
export default async function Page({params}:{params:Promise<{info:string}>}){const page=pages[(await params).info];if(!page)notFound();
return <article className="mx-auto max-w-2xl"><h1 className="mb-6 text-4xl">{page[0]}</h1>{page[1].map(t=><p key={t} className="mb-4">{t}</p>)}</article>}

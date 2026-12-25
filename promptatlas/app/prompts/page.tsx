import Library from "@/components/Library";
import {prompts,categories} from "@/lib/data";
export const metadata={title:"Prompts | PromptAtlas"};
export default async function Page({searchParams}:{searchParams:Promise<{category?:string;q?:string}>}){const {category,q}=await searchParams;
return <><h1 className="mb-6 text-4xl">Bibliothèque de prompts</h1><Library key={`${category}-${q}`} query={q} initial={category} categories={categories} items={prompts.map(({text,...p})=>p)}/></>}

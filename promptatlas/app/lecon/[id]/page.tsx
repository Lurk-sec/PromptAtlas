import {notFound} from "next/navigation";
import Gate from "@/components/Energy";
import Lesson from "@/components/Lesson";
import {lessons} from "@/lib/lessons";
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const l=lessons.find(x=>x.id===id);if(!l)notFound();return <div className="mx-auto max-w-2xl"><Gate key={l.id} free={l.id==="m1-1"}><Lesson l={l}/></Gate></div>}

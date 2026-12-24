import {ToolGrid} from "@/components/ui";
import {tools} from "@/lib/data";
export const metadata={title:"AI Tools | PromptAtlas"};
export default function Page(){return <><h1 className="text-4xl">AI tools</h1><p className="my-4 text-muted">Demonstration entries, not yet verified. Check each official site for current features and pricing.</p><ToolGrid items={tools}/></>}

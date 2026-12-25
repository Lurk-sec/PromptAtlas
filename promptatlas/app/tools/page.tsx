import {ToolGrid} from "@/components/ui";
import {tools} from "@/lib/data";
export const metadata={title:"Outils IA | PromptAtlas"};
export default function Page(){return <><h1 className="text-4xl">Outils IA</h1><p className="my-4 text-muted">Fiches non vérifiées. Consultez chaque site officiel pour les fonctions et les tarifs.</p><ToolGrid items={tools}/></>}

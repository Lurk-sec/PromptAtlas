import Game from "@/components/Game";
export const metadata={title:"Jeux IA | PromptAtlas"};
export default function Page(){return <><h1 className="mb-2 text-center text-4xl">Votre sentier IA</h1><p className="mb-6 text-center text-muted">Réussissez les deux tiers d’une étape pour ouvrir la suivante.</p><Game/></>}

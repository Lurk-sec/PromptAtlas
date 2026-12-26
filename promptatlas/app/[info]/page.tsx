import {notFound} from "next/navigation";
const pages:Record<string,[string,string[]]>={
about:["À propos",["PromptAtlas est une plateforme d’apprentissage de l’IA en construction.","Les comptes existent ; aucun paiement n’est actif."]],
contact:["Contact",["L’adresse de contact sera publiée ici avant l’ouverture."]],
privacy:["Confidentialité (brouillon)",["Si vous créez un compte, votre adresse e-mail, votre énergie et vos réponses aux exercices sont enregistrées chez Supabase (serveurs à Paris). Vos scores restent dans ce navigateur.","L’hébergeur peut conserver des journaux techniques. Texte à compléter avant le lancement."]],
terms:["Conditions d’utilisation (brouillon)",["Démonstration inachevée. Rien n’est à vendre.","Vérifiez les réponses des IA. Conditions à compléter avant le lancement."]]};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(pages).map(info=>({info}));
export default async function Page({params}:{params:Promise<{info:string}>}){const page=pages[(await params).info];if(!page)notFound();
return <article className="mx-auto max-w-2xl"><h1 className="mb-6 text-4xl">{page[0]}</h1>{page[1].map(t=><p key={t} className="mb-4">{t}</p>)}</article>}

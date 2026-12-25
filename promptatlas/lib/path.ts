import {games} from "./learn";
export type Ex={t:string;ctx?:string;o:string[];ok:number[];why:string;build?:boolean};
const e=(t:string,o:string[],ok:number[],why:string,ctx?:string,build?:boolean):Ex=>({t,o,ok,why,ctx,build});
const old=(g:number,l:number)=>games[g].levels[l].map(x=>e(x.q,x.o,[x.a],x.why));
export type Step={id:string;titre:string;icon:string;color:string;ex:Ex[]};
const s=(id:string,titre:string,icon:string,color:string,ex:Ex[]):Step=>({id,titre,icon,color,ex});
export const steps:Step[]=[
s("quiz-0","Quiz IA : premiers pas","","bg-glacier",old(0,0)),
s("vrai-faux-0","Vrai ou faux","","bg-mint",old(1,0)),
s("builder-0","Construire un prompt","","bg-orange",[
e("Mission : obtenir une recette pour ce soir. Choisissez les 3 blocs utiles.",["Tu es un cuisinier pour débutants.","Fais quelque chose.","J’ai des œufs et 20 minutes.","Réponds en étapes numérotées.","J’aime le mot « bleu »."],[0,2,3],"Un rôle, un contexte et un format guident la réponse.",undefined,true),
e("Mission : réviser la photosynthèse. Choisissez l’objectif et la contrainte.",["Explique-moi la photosynthèse.","Parle de plantes ou d’autre chose.","En 5 phrases, niveau collège.","Sois très long et compliqué."],[0,2],"L’objectif est précis et la longueur est fixée.",undefined,true)]),
s("detective-0","Détective IA","","bg-gold",[
e("Touchez les 2 affirmations fausses.",["L’eau gèle vers 0 °C au niveau de la mer.","Le mont Blanc est dans les Pyrénées.","La Terre tourne autour du Soleil.","Une année compte 20 mois."],[1,3],"Le mont Blanc est dans les Alpes, et une année compte 12 mois.","Réponse d’une IA à vérifier"),...old(2,0)]),
s("battle-0","Duel de prompts","","bg-orange",[
e("Quelle version est la meilleure ?",["Écris un message, vite.","Écris un message à mon professeur pour demander un délai."],[1],"Le destinataire et le but sont précisés.","Prompt de départ : « Écris un message »"),
e("Améliorez encore.",["Ajoute : ton poli, 4 phrases, nouveau délai vendredi.","Ajoute : s’il te plaît, fais de ton mieux."],[0],"Des contraintes vérifiables valent mieux qu’un vague encouragement.","Écris un message à mon professeur pour demander un délai.")]),
s("quiz-1","Quiz IA : les LLM","","bg-glacier",old(0,1)),
s("mission-0","Mission : le faux chiffre","","bg-lilac",[
e("Que faites-vous en premier ?",["Je l’ajoute à mon exposé.","Je demande la source et je la vérifie."],[1],"Une source doit exister et dire la même chose.","Une IA vous donne un pourcentage surprenant."),
e("La source citée est introuvable. Et maintenant ?",["Je retire le chiffre ou j’en trouve un fiable.","J’invente un titre de source."],[0],"Sans source fiable, on ne l’affirme pas.","Vous avez cherché le document.")]),
s("vrai-faux-1","Vrai ou faux : expert","","bg-mint",old(1,1)),
s("detective-1","Détective : niveau 2","","bg-gold",old(2,1)),
s("quiz-2","Sommet : risques","","bg-glacier",old(0,2))];

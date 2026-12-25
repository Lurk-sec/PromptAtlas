export type Prompt={slug:string;title:string;desc:string;category:string;level:string;premium:boolean;text:string};
const p=(slug:string,title:string,category:string,desc:string,text:string,premium=false,level="Débutant"):Prompt=>({slug,title,category,desc,text,premium,level});
export const categories=["Rédaction","Apprentissage","Productivité","Commerce et marketing","Création d’images","Programmation","Vie quotidienne"];
export const prompts:Prompt[]=[
p("clear-email","Écrire un e-mail clair",categories[0],"Transformez vos notes en message poli.","Rédige un e-mail court et cordial à [destinataire] sur [sujet] à partir de ces notes : [notes]. Termine par une demande claire."),
p("explain-simply","Expliquer simplement",categories[1],"Comprenez une idée difficile pas à pas.","Explique [sujet] à un grand débutant avec un exemple du quotidien, puis pose-moi deux questions pour vérifier que j’ai compris."),
p("plan-my-day","Organiser ma journée",categories[2],"Transformez une liste en programme réaliste.","Voici mes tâches : [tâches]. J’ai [nombre] heures. Classe-les par priorité, estime leur durée et ajoute des pauses."),
p("customer-profile","Esquisser un profil client",categories[3],"Décrivez à qui sert votre produit.","Je vends [produit]. Décris trois types de clients possibles, leurs besoins et les questions à poser à de vraies personnes.",true,"Intermédiaire"),
p("cozy-illustration","Illustration chaleureuse",categories[4],"Une scène douce pour un générateur d’images.","Un coin lecture près d’une fenêtre un soir de pluie, lumière douce, illustration en aplats, palette bleue et orange."),
p("fix-my-bug","Corriger un bogue",categories[5],"Un débogage guidé.","Mon code devrait [objectif], mais [problème]. Code : [code]. Explique la cause probable et propose la plus petite correction."),
p("weekly-meals","Idées de dîners",categories[6],"Cuisinez avec ce que vous avez.","Propose cinq dîners simples avec [ingrédients], sans [restrictions]. Ajoute une liste de courses.")];
export const tools=[
["ChatGPT","Assistant","Assistant conversationnel généraliste d’OpenAI.","https://chatgpt.com"],
["Claude","Assistant","Assistant conversationnel généraliste d’Anthropic.","https://claude.ai"],
["Gemini","Assistant","Assistant conversationnel généraliste de Google.","https://gemini.google.com"],
["Perplexity","Recherche","Répond aux questions avec des liens vers ses sources.","https://www.perplexity.ai"],
["Midjourney","Images","Crée des images à partir de descriptions.","https://www.midjourney.com"],
["GitHub Copilot","Code","Aide à programmer dans votre éditeur.","https://github.com/features/copilot"]];
export const guides=[
["getting-started","Débuter avec l’IA","Bases","Choisissez un assistant et confiez-lui une petite tâche réelle. Relisez avec esprit critique et ne partagez jamais de mot de passe ni de données privées."],
["effective-prompts","Écrire un bon prompt","Prompts","Dites ce que vous voulez, pour qui et sous quel format. Donnez un exemple, puis affinez."],
["ai-models","Comprendre les modèles","Bases","Un modèle est entraîné sur de nombreuses données. Ses forces, sa vitesse et son coût varient, et il peut ignorer l’actualité."],
["productivity","Gagner en productivité","Travail","Commencez par les résumés, brouillons et listes. Vérifiez les noms, chiffres et dates."],
["studying","Réviser avec l’IA","Études","Demandez des explications et des quiz plutôt que des devoirs tout faits. Vérifiez dans vos cours."],
["creative","Créer avec l’IA","Créativité","Faites naître beaucoup d’idées, puis choisissez et retravaillez celles qui vous ressemblent."]];

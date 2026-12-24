export type Prompt={slug:string;title:string;desc:string;category:string;level:string;premium:boolean;text:string};
const p=(slug:string,title:string,category:string,desc:string,text:string,premium=false,level="Beginner"):Prompt=>({slug,title,category,desc,text,premium,level});
export const categories=["Writing & Content","Education & Learning","Productivity","Business & Marketing","Image Generation","Coding & Development","Everyday Life"];
export const prompts:Prompt[]=[
p("clear-email","Write a clear email",categories[0],"Turn rough notes into a polite email.","Write a short, friendly email to [recipient] about [topic]. Use these notes: [notes]. End with one clear request."),
p("explain-simply","Explain it simply",categories[1],"Understand a hard idea step by step.","Explain [topic] to a complete beginner. Use one everyday example, then ask me two questions to check I understood."),
p("plan-my-day","Plan my day",categories[2],"Turn a to-do list into a realistic plan.","Here are my tasks: [tasks]. I have [hours] hours. Order them by priority, estimate each one and include breaks."),
p("customer-profile","Sketch a customer profile",categories[3],"Describe who your product is for.","I sell [product]. Describe three possible customer types, their needs, and questions I should ask real people to check.",true,"Intermediate"),
p("cozy-illustration","Cozy illustration",categories[4],"A warm scene for an image model.","A cozy reading corner by a window on a rainy evening, soft lamp light, flat illustration, limited blue and orange palette."),
p("fix-my-bug","Help me fix a bug",categories[5],"Get a guided debugging session.","My code should [goal] but instead [problem]. Code: [code]. Explain the likely cause, then suggest the smallest fix."),
p("weekly-meals","Weekly dinner ideas",categories[6],"Plan dinners from what you have.","Suggest five simple dinners using [ingredients]. Avoid [restrictions]. Add one combined shopping list.")];
export const tools=[
["ChatGPT","Assistant","General-purpose chat assistant by OpenAI.","https://chatgpt.com"],
["Claude","Assistant","General-purpose chat assistant by Anthropic.","https://claude.ai"],
["Gemini","Assistant","General-purpose chat assistant by Google.","https://gemini.google.com"],
["Perplexity","Research","Answers questions with links to sources.","https://www.perplexity.ai"],
["Midjourney","Images","Creates images from text descriptions.","https://www.midjourney.com"],
["GitHub Copilot","Coding","Coding assistance inside your editor.","https://github.com/features/copilot"]];
export const guides=[
["getting-started","Getting started with AI","Basics","Pick one assistant and ask it for help with a small, real task. Read the answer critically: AI can be confidently wrong. Never share passwords or private data."],
["effective-prompts","How to write effective prompts","Prompting","Say what you want, who it is for and what format you need. Give an example if you have one. Then refine: ask for shorter, simpler or different."],
["ai-models","Understanding AI models","Basics","A model is a program trained on large amounts of data to predict useful output. Models differ in strengths, speed and cost, and may not know recent events."],
["productivity","Using AI for productivity","Work","Start with repetitive text: summaries, drafts and task lists. Check names, numbers and dates before you send anything."],
["studying","AI for studying","Learning","Ask for explanations and quizzes rather than finished homework. Verify facts in your course material and follow your school's rules."],
["creative","AI for creative projects","Creativity","Use AI to brainstorm many options, then choose and rework the ones that sound like you."]];

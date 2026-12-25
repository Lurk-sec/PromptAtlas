export type P=Record<string,number>;
const get=<T,>(k:string,d:T):T=>{try{return JSON.parse(localStorage.getItem(k)||"")}catch{return d}};
export const read=()=>get<P>("pa-progress",{});
export const passed=(score:number|undefined,total:number)=>(score??0)>=Math.ceil(total*2/3);
const day=(back=0)=>{const d=new Date();d.setDate(d.getDate()-back);return d.toLocaleDateString("sv")};
export function save(id:string,score:number){const p=read();p[id]=Math.max(p[id]??0,score);const days=new Set(get<string[]>("pa-days",[]));days.add(day());
try{localStorage.setItem("pa-progress",JSON.stringify(p));localStorage.setItem("pa-days",JSON.stringify([...days]));return true}catch{return false}}
export function stats(){const p=read(),days=get<string[]>("pa-days",[]);let n=days.includes(day())?0:1,streak=0;while(days.includes(day(n))){streak++;n++}
return {p,streak,today:days.includes(day()),xp:Object.values(p).reduce((a,b)=>a+b*10,0)}}

"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {supabase} from "@/lib/supabase";
export default function AuthForm({signup}:{signup?:boolean}){
const [user,setUser]=useState<string|null>(null),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
useEffect(()=>{const {data}=supabase.auth.onAuthStateChange((_,s)=>setUser(s?.user.email??null));return ()=>data.subscription.unsubscribe()},[]);
async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMsg("");const f=new FormData(e.currentTarget),c={email:String(f.get("email")),password:String(f.get("password"))};
const r=signup?await supabase.auth.signUp(c):await supabase.auth.signInWithPassword(c);setBusy(false);
if(r.error)setMsg(signup?"Inscription impossible. Réessayez plus tard ou avec une autre adresse.":"Connexion impossible. Vérifiez l’adresse, le mot de passe et la confirmation par e-mail.");else if(signup&&!r.data.session)setMsg("Consultez vos e-mails, confirmez l’adresse, puis connectez-vous.")}
if(user)return <div className="card mx-auto max-w-sm text-center"><p className="mb-4">Connecté : <strong>{user}</strong></p><Link className="btn" href="/academie">Aller à l’Académie</Link><button className="mt-4 block w-full underline" onClick={()=>supabase.auth.signOut()}>Se déconnecter</button></div>;
return <div className="mx-auto max-w-sm"><h1 className="mb-5 text-3xl">{signup?"Créer votre compte":"Connexion"}</h1><form className="card space-y-4" onSubmit={send}><label className="block">Adresse e-mail<input name="email" className="field" type="email" required autoComplete="email"/></label><label className="block">Mot de passe (8 caractères minimum)<input name="password" className="field" type="password" required minLength={8} autoComplete={signup?"new-password":"current-password"}/></label><button className="btn w-full" disabled={busy}>{busy?"Patientez…":signup?"S’inscrire":"Se connecter"}</button>{msg&&<p role="status">{msg}</p>}</form><Link className="mt-4 block underline" href={signup?"/login":"/signup"}>{signup?"J’ai déjà un compte":"Créer un compte"}</Link></div>}

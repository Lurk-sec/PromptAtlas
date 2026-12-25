"use client";
import {useState} from "react";
import Link from "next/link";
export default function AuthForm({signup}:{signup?:boolean}){
const [done,set]=useState(false);const title=signup?"Créer votre compte":"Connexion";
return <div className="mx-auto max-w-sm"><h1 className="text-3xl">{title}</h1><p className="my-3 text-muted">Démonstration : aucun compte n’est créé et rien n’est envoyé. N’utilisez pas un vrai mot de passe.</p>
<form className="card space-y-4" onSubmit={e=>{e.preventDefault();set(true)}}>
<label className="block">Adresse e-mail<input className="field" type="email" required autoComplete="email"/></label>
<label className="block">Mot de passe<input className="field" type="password" required minLength={8}/></label>
<button className="btn w-full">{signup?"Tester l’inscription":"Tester la connexion"}</button>
{done&&<p role="status">Formulaire vérifié. Les vrais comptes arriveront bientôt.</p>}</form>
<Link className="mt-4 block underline" href={signup?"/login":"/signup"}>{signup?"J’ai déjà un compte":"Créer un compte"}</Link></div>}

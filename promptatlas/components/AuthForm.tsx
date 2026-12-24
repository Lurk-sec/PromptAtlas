"use client";
import {useState} from "react";
import Link from "next/link";
export default function AuthForm({signup}:{signup?:boolean}){
const [done,set]=useState(false);const title=signup?"Create your account":"Log in";
return <div className="mx-auto max-w-sm"><h1 className="text-3xl">{title}</h1><p className="my-3 text-muted">Demonstration only. No account is created and nothing is sent. Do not enter a real password.</p>
<form className="card space-y-4" onSubmit={e=>{e.preventDefault();set(true)}}>
<label className="block">Email<input className="field" type="email" required autoComplete="email"/></label>
<label className="block">Password<input className="field" type="password" required minLength={8}/></label>
<button className="btn w-full">{signup?"Try demo signup":"Try demo login"}</button>
{done&&<p role="status">Form checked. Real accounts arrive in phase 3.</p>}</form>
<Link className="mt-4 block underline" href={signup?"/login":"/signup"}>{signup?"I already have an account":"Create an account"}</Link></div>}

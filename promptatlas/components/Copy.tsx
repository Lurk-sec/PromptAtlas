"use client";
import {useState} from "react";
export default function Copy({text}:{text:string}){
const [msg,set]=useState("Copier le prompt");
return <button className="btn" aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(text);set("Copié")}catch{set("Échec : sélectionnez le texte")}setTimeout(()=>set("Copier le prompt"),2500)}}>{msg}</button>}

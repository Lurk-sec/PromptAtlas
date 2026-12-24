"use client";
import {useState} from "react";
export default function Copy({text}:{text:string}){
const [msg,set]=useState("Copy prompt");
return <button className="btn" aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(text);set("Copied")}catch{set("Copy failed, select the text")}setTimeout(()=>set("Copy prompt"),2500)}}>{msg}</button>}

"use client";
import {useState} from "react";import {Card} from "./ui";import {models,capNames} from "@/lib/data";
const need:[string,number][]=[["Text",0],["Image",4],["Audio",8],["Video",6],["Coding",2],["Reasoning",1]];
export default function Directory({q0,c0}:{q0:string;c0:string}){const[q,sq]=useState(q0),[cat,sc]=useState(c0),[p,sp]=useState(""),[lic,sl]=useState(""),[sort,ss]=useState("name"),[f,sf]=useState<number[]>([]);
const avg=(s:number[])=>s.reduce((a,b)=>a+b,0)/s.length;
const list=models.filter(m=>[m.name,m.provider,...m.tags,...capNames.filter((_,i)=>m.caps[i]==="Y")].join(" ").toLowerCase().includes(q.toLowerCase())&&(!cat||m.tags.includes(cat))&&(!p||m.provider===p)&&(!lic||String(m.open)===lic)&&f.every(i=>m.caps[i]==="Y"))
.sort((a,b)=>sort==="date"?b.date.localeCompare(a.date):sort==="score"?avg(b.scores)-avg(a.scores):sort==="provider"?a.provider.localeCompare(b.provider):a.name.localeCompare(b.name));
const Sel=(v:string,set:(s:string)=>void,o:string[][])=><select className="input" value={v} onChange={e=>set(e.target.value)}>{o.map(([k,n])=><option key={k} value={k}>{n}</option>)}</select>;
return <><h1>Explore Models</h1><div className="flex flex-wrap gap-2 mb-3"><input className="input" placeholder="Name, provider, capability" value={q} onChange={e=>sq(e.target.value)}/>
{Sel(cat,sc,[["","All categories"],...["Large Language Models","Image Generation","Video Generation","Audio Models","Multimodal Models","Coding Models","Open-source Models","Reasoning Models"].map(x=>[x,x])])}
{Sel(p,sp,[["","All providers"],...models.map(m=>[m.provider,m.provider])])}{Sel(lic,sl,[["","Any license"],["true","Open-source"],["false","Closed-source"]])}
{Sel(sort,ss,[["name","A–Z"],["date","Release date"],["provider","Provider"],["score","Sample score"]])}</div>
<div className="flex flex-wrap gap-2 mb-6">{need.map(([n,i])=><button key={n} className={"btn "+(f.includes(i)?"on":"")} onClick={()=>sf(f.includes(i)?f.filter(x=>x!==i):[...f,i])}>{n}</button>)}</div>
{list.length?<div className="grid3">{list.map(m=><Card key={m.id} m={m}/>)}</div>:<p className="card mut">No sample models match. Try clearing a filter.</p>}</>}

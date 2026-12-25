"use client";
import {useState} from "react";import {models} from "@/lib/data";import {Card,Sample} from "@/components/ui";
const uses:[string,number,number][]=[["Coding",2,3],["Research",1,1],["Writing",0,0],["Mathematics",3,4],["Image Generation",5,5],["Video Generation",7,5],["Data Analysis",2,1],["Everyday Conversation",0,0]];
const prefs=["Free (open weights)","Paid","Open-source","Closed-source","Fast responses","Better reasoning","Long context"];
export default function P(){const[u,su]=useState(-1),[p,sp]=useState<string[]>([]);const has=(i:number)=>p.includes(prefs[i]);
const res=u<0?[]:models.filter(m=>m.caps[uses[u][1]]==="Y"&&(!(has(0)||has(2))||m.open)&&(!(has(1)||has(3))||!m.open)&&(!has(4)||m.speed[1]>=100)&&(!has(5)||m.scores[1]>=80)&&(!has(6)||m.caps[11]==="Y")).sort((a,b)=>b.scores[uses[u][2]]-a.scores[uses[u][2]]).slice(0,3);
return <><h1>AI Finder</h1><h2>What do you want to use AI for?</h2><div className="flex flex-wrap gap-2">{uses.map(([n],i)=><button key={n} className={"btn "+(u===i?"on":"")} onClick={()=>su(i)}>{n}</button>)}</div>
<h2>Preferences</h2><div className="flex flex-wrap gap-2 mb-6">{prefs.map(x=><button key={x} className={"btn "+(p.includes(x)?"on":"")} onClick={()=>sp(p.includes(x)?p.filter(y=>y!==x):[...p,x])}>{x}</button>)}</div>
{u>=0&&<><Sample t="Sample recommendations, not objective rankings"/>{res.length?<div className="grid3">{res.map(m=><div key={m.id}><Card m={m}/><p className="text-sm mt-2">Why: supports this use case, sample score {m.scores[uses[u][2]]}{p.length?`, and matches ${p.join(", ")}`:""}.</p></div>)}</div>:<p className="card mut">No sample model matches. Remove a preference or pick another use.</p>}</>}</>}

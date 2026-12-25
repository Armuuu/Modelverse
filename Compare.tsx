"use client";
import {useState} from "react";import {models,benchmarks,capNames,get,status,Model} from "@/lib/data";import {Bars,Caps} from "./charts";import {Sample} from "./ui";
function Table({head,rows}:{head:string[];rows:React.ReactNode[][]}){return <div className="wrap"><table><thead><tr>{head.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
function Pick({v,set,label}:{v:Model;set:(id:string)=>void;label:string}){const[q,sq]=useState("");return <div className="card grid gap-2"><b>{label}</b><input className="input" placeholder="Search models" value={q} onChange={e=>sq(e.target.value)}/>
<select className="input" value={v.id} onChange={e=>set(e.target.value)}>{models.filter(m=>m.id===v.id||(m.name+m.provider).toLowerCase().includes(q.toLowerCase())).map(m=><option value={m.id} key={m.id}>{m.name}</option>)}</select></div>}
export default function Compare({a0,b0}:{a0:string;b0:string}){const[ai,sa]=useState(a0),[bi,sb]=useState(b0),[sorted,so]=useState(false);const a=get(ai)??models[0],b=get(bi)??models[1],h=["",a.name,b.name];
const win=(x:number,y:number,low=false)=>x===y?"Tie":(x<y)===low?a.name:b.name;
const rows=benchmarks.map((n,i)=>({n:n.name,x:a.scores[i],y:b.scores[i]}));if(sorted)rows.sort((p,q)=>Math.abs(q.x-q.y)-Math.abs(p.x-p.y));
const total=(m:Model)=>+(m.speed[0]+500/m.speed[1]).toFixed(1);
return <><h1>Compare Models</h1><div className="grid sm:grid-cols-2 gap-4"><Pick label="Model A" v={a} set={sa}/><Pick label="Model B" v={b} set={sb}/></div>
<h2>Overview <Sample/></h2><Table head={h} rows={[["Provider",a.provider,b.provider],["Category",a.tags[0],b.tags[0]],["Released",a.date,b.date],["Context window","Not Disclosed","Not Disclosed"],["Open-source",a.open?"Yes":"No",b.open?"Yes":"No"]]}/>
<h2>Benchmarks</h2><p className="mb-3"><Sample t="Illustrative Data — Not Verified Benchmark Results"/><button className={"btn "+(sorted?"on":"")} onClick={()=>so(!sorted)}>Sort by difference</button></p>
<Table head={["Benchmark",a.name,b.name,"Difference","Better in sample","Source","Status"]} rows={rows.map(r=>[r.n,r.x,r.y,Math.abs(r.x-r.y),win(r.x,r.y),"Sample dataset","Illustrative"])}/>
<h2>Charts</h2><div className="grid gap-4 lg:grid-cols-2"><Bars list={[a,b]}/><Caps a={a} b={b}/></div>
<h2>Capability Matrix <Sample/></h2><Table head={h} rows={[2,1,3,0,4,5,8,6,10,11].map(i=>[i===0?"Writing":capNames[i],status(a.caps[i]),status(b.caps[i])])}/>
<h2>Pricing per 1M tokens <Sample/></h2><Table head={h} rows={["Input","Output","Cached input"].map((n,i)=>[n,"$"+a.price[i],"$"+b.price[i]])}/>
<h2>Speed <Sample/></h2><Table head={h} rows={[["Time to first token (s)",a.speed[0],b.speed[0]],["Tokens per second",a.speed[1],b.speed[1]],["Total time, 500 tokens (s)",total(a),total(b)]]}/>
<h2>Summary <Sample/></h2><ul className="card">{[["coding",win(a.scores[3],b.scores[3])],["reasoning",win(a.scores[1],b.scores[1])],["mathematics",win(a.scores[4],b.scores[4])],["multimodal",win(a.scores[5],b.scores[5])],["price (input + output)",win(a.price[0]+a.price[1],b.price[0]+b.price[1],true)]].map(([k,v])=><li key={k}>Better in {k}: <b>{v}</b></li>)}<li className="mut mt-2">There is no universal winner; the best model depends on your requirements.</li></ul></>}

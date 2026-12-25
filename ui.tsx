"use client";
import Link from "next/link";import {useState} from "react";import {useRouter} from "next/navigation";import {Menu,Moon,Boxes} from "lucide-react";
import type {Model} from "@/lib/data";
const nav=[["/","Home"],["/models","Explore Models"],["/benchmarks","Benchmarks"],["/compare","Compare"],["/leaderboards","Leaderboards"],["/ai-finder","AI Finder"],["/updates","Updates"]];
export function Search({big}:{big?:boolean}){const r=useRouter();const[q,set]=useState("");
return <form className={big?"flex gap-2 max-w-xl":"flex"} onSubmit={e=>{e.preventDefault();r.push("/models?q="+encodeURIComponent(q))}}><input aria-label="Search" className="input flex-1" value={q} onChange={e=>set(e.target.value)} placeholder={big?"Search AI models, companies, or capabilities...":"Search..."}/>{big&&<button className="btn on">Search</button>}</form>}
export function Header(){const[o,set]=useState(false);return <header className="card !rounded-none flex flex-wrap items-center gap-3 !py-3">
<Link href="/" className="font-bold flex gap-2"><Boxes/>MODELVERSE</Link>
<button aria-label="Menu" className="btn lg:hidden ml-auto" onClick={()=>set(!o)}><Menu size={16}/></button>
<nav className={(o?"flex flex-col w-full":"hidden")+" lg:flex lg:flex-row lg:w-auto gap-4 text-sm"}>{nav.map(([h,n])=><Link key={h} href={h} onClick={()=>set(false)}>{n}</Link>)}</nav>
<div className="lg:ml-auto"><Search/></div><button aria-label="Toggle theme" className="btn" onClick={()=>document.documentElement.classList.toggle("light")}><Moon size={16}/></button></header>}
export const Sample=({t="Illustrative"}:{t?:string})=><span className="badge text-amber-500">{t}</span>;
export const Card=({m}:{m:Model})=><Link href={"/models/"+m.id} className="card block"><div className="flex gap-3 items-center"><span className="btn on font-bold">{m.name[0]}</span><div><b>{m.name}</b><div className="mut text-sm">{m.provider}</div></div></div>
<p className="text-sm my-3">{m.about}</p><p className="mut text-xs mb-2">{m.date} · {m.open?"Open-source (open weights)":"Closed-source"}</p>{m.tags.map(t=><span className="badge" key={t}>{t.replace(" Models","")}</span>)}<div><Sample/></div><span className="btn mt-2">View Details</span></Link>;

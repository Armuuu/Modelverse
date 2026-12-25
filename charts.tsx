"use client";
import {ResponsiveContainer as R,BarChart,Bar,XAxis,YAxis,Tooltip,Legend,RadarChart,Radar,PolarGrid,PolarAngleAxis} from "recharts";
import {benchmarks,capNames,Model} from "@/lib/data";
export function Bars({list}:{list:Model[]}){const d=benchmarks.map((b,i)=>({n:b.name,...Object.fromEntries(list.map(m=>[m.name,m.scores[i]]))}));
return <div className="card h-[420px]"><R><BarChart data={d} layout="vertical"><XAxis type="number" domain={[0,100]}/><YAxis type="category" dataKey="n" width={100} fontSize={11}/><Tooltip contentStyle={{background:"var(--card)"}}/><Legend/>{list.map((m,i)=><Bar key={m.id+i} dataKey={m.name} fill={i?"var(--b)":"var(--a)"}/>)}</BarChart></R></div>}
export function Caps({a,b}:{a:Model;b:Model}){const v=(c:string)=>c==="Y"?2:c==="U"?1:0;const d=capNames.map((n,i)=>({n,A:v(a.caps[i]),B:v(b.caps[i])}));
return <div className="card h-80"><p className="mut text-xs">A = {a.name}, B = {b.name}. 2 supported, 1 unknown, 0 not supported</p><R height="90%"><RadarChart data={d} outerRadius="65%"><PolarGrid/><PolarAngleAxis dataKey="n" fontSize={9}/><Radar dataKey="A" stroke="var(--a)" fill="var(--a)" fillOpacity={.25}/><Radar dataKey="B" stroke="var(--b)" fill="var(--b)" fillOpacity={.25}/></RadarChart></R></div>}

import "./globals.css";import Link from "next/link";import {Header} from "@/components/ui";
export const metadata={title:"MODELVERSE"};
export default function L({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main className="max-w-6xl mx-auto p-4 py-10">{children}</main>
<footer className="mut text-sm flex flex-wrap gap-4 justify-center p-8">{[["/info/about","About"],["/models","Explore Models"],["/benchmarks","Benchmarks"],["/compare","Compare Models"],["/info/privacy","Privacy Policy"],["/info/terms","Terms of Service"],["/info/contact","Contact"]].map(([h,n])=><Link key={h} href={h}>{n}</Link>)}</footer></body></html>}

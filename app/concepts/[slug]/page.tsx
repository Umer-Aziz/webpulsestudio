import { notFound } from "next/navigation";
import Link from "next/link";
import { concepts } from "../../lib/concepts";
import { ConceptDesign } from "../../components/ConceptDesign";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const concept=concepts.find(p=>p.slug===slug);
  return {title: concept ? concept.name + " – Fictional design concept" : "Design concept", robots:{index:false,follow:true}, alternates:{canonical:"https://www.webpulsestudio.co.uk/concepts/"+slug}};
}
export function generateStaticParams(){return concepts.map(p=>({slug:p.slug}));}
export default async function Demo({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!concepts.some(p=>p.slug===slug))notFound();return <main className="min-h-screen bg-slate-100 p-4 text-slate-900 sm:p-8"><div className="mx-auto max-w-6xl"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><Link href="/portfolio" className="font-semibold text-blue-700">← Back to portfolio</Link><span className="text-xs font-bold uppercase tracking-widest">Fictional UI/UX concept</span></div><ConceptDesign slug={slug}/></div></main>;}

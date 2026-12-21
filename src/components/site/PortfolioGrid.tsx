import {useState} from "react";
import {projects} from "@/data/content";
export function PortfolioGrid(){
const [filter,set]=useState("All");
return <><div className="flex flex-wrap gap-2 mb-9">{["All",...new Set(projects.map(x=>x.category))].map(c=><button type="button" key={c} aria-pressed={filter===c} onClick={()=>set(c)} className="cursor-pointer border border-border px-4 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-primary-foreground">{c}</button>)}</div>
<div className="folio-grid" aria-live="polite">{projects.filter(x=>filter==="All"||filter===x.category).map(x=><a key={x.id} href={'/portfolio/'+x.id}>
{x.coverImage && !x.confidential && <img className="w-full aspect-square object-contain mb-6" src={x.coverImage} loading="lazy" alt=""/>}
<small>{x.genre||x.category}</small><h2>{x.confidential?"Confidential project":x.title}</h2><p>{x.summary}</p><b>Read case study →</b></a>)}</div></>}

import { ClientReviews } from "@/components/site/ClientReviews";
import {createFileRoute} from "@tanstack/react-router";
import {PageShell} from "@/components/site/PageShell";
import {projects} from "@/data/content";
export const Route=createFileRoute("/testimonials")({
  component: Stories,
  head:()=>({meta:[{title:"Testimonials | Mercy Writes"},{name:"description",content:"Read 11 client reviews and explore Mercy’s notes on completed book projects."}],links:[{rel:"canonical",href:"/testimonials"}]})
});
function Stories(){
 return <PageShell eyebrow="Testimonials" title="What authors say about me" intro="11 reviews from nine clients across six countries. Select any review to visit the original service listing.">
<ClientReviews />

<div className="folio-copy mt-16 border-t border-border pt-8"><p className="eyebrow">Project notes from Mercy</p>
 {["project-08","project-02","project-03"].map(id=>{
 const project=projects.find(x=>x.id===id);
 if(!project?.outcome)return null;
 return <article key={id} className="pb-8 border-b border-border"><h2>{project.title}</h2><p>{project.outcome}</p><a href={"/portfolio/"+id}>Read the case study →</a></article>})}
 <a href="/contact">Tell me about your book →</a></div></PageShell>
}
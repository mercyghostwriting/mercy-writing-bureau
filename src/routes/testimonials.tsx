import { ClientReviews } from "@/components/site/ClientReviews";
import {createFileRoute} from "@tanstack/react-router";
import {PageShell} from "@/components/site/PageShell";
import {projects} from "@/data/content";
export const Route=createFileRoute("/testimonials")({
  component: Stories,
  head:()=>({meta:[{title:"Client stories | The Writing Bureau"},{name:"description",content:"Read 11 Fiverr reviews and explore Mercy’s notes on completed book projects."}],links:[{rel:"canonical",href:"/testimonials"}]})
});
function Stories(){
 return <PageShell eyebrow="Client stories" title="In our clients’ words" intro="11 Fiverr reviews from nine buyers across six countries. Some clients reviewed more than one order.">
<ClientReviews />
<a className="bureau-button inline-flex mt-9" href="https://www.fiverr.com/s/gvNkg9Y" target="_blank" rel="noopener noreferrer">Read reviews on Fiverr ↗</a>
<div className="folio-copy mt-16 border-t border-border pt-8"><p className="eyebrow">Project notes from Mercy</p>
 {["project-08","project-02","project-03"].map(id=>{
 const project=projects.find(x=>x.id===id);
 if(!project?.outcome)return null;
 return <article key={id} className="pb-8 border-b border-border"><h2>{project.title}</h2><p>{project.outcome}</p><a href={"/portfolio/"+id}>Read the case study →</a></article>})}
 <h2>Our freelance profiles</h2><div className="mt-6 flex flex-wrap gap-6"><a className="editorial-link" href="https://www.fiverr.com/s/gvNkg9Y" target="_blank" rel="noopener noreferrer">View Fiverr profile ↗</a><a className="editorial-link" href="https://www.upwork.com/freelancers/~0172761836fe698536?mp_source=share" target="_blank" rel="noopener noreferrer">View Upwork profile ↗</a></div></div></PageShell>
}
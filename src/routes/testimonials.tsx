import {createFileRoute} from "@tanstack/react-router";
import {PageShell} from "@/components/site/PageShell";
import {projects} from "@/data/content";
export const Route=createFileRoute("/testimonials")({
  component: Stories,
  head:()=>({meta:[{title:"Client stories | The Writing Bureau"},{name:"description",content:"Mercy shares what happened after the writing, from a finished memoir to a fantasy sequel."}],links:[{rel:"canonical",href:"/testimonials"}]})
});
function Stories(){
 return <PageShell eyebrow="Client stories" title="After the manuscript" intro="Project notes from Mercy on what authors shared with us after delivery.">
 <div className="folio-copy">
 {["project-06","project-08","project-02","project-03"].map(id=>{
 const project=projects.find(x=>x.id===id);
 if(!project?.outcome)return null;
 return <article key={id} className="pb-8 border-b border-border"><h2>{project.title}</h2><p>{project.outcome}</p><a href={"/portfolio/"+id}>Read the case study →</a></article>})}
 <h2>Our freelance profiles</h2><div className="mt-6 flex flex-wrap gap-6"><a className="editorial-link" href="https://www.fiverr.com/s/gvNkg9Y" target="_blank" rel="noopener noreferrer">View Fiverr profile ↗</a><a className="editorial-link" href="https://www.upwork.com/freelancers/~0172761836fe698536?mp_source=share" target="_blank" rel="noopener noreferrer">View Upwork profile ↗</a></div></div></PageShell>
}
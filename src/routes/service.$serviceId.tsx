import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import {guides} from "@/data/guides";
import {projects} from "@/data/content";
export const Route=createFileRoute("/service/$serviceId")({
loader:({params})=>{const g=guides.find(x=>x[0]===params.serviceId);if(!g)throw notFound();return g},
head:({loaderData:g})=>({meta:[{title:(g?.[1]||"Services")+" | The Writing Bureau"},{name:"description",content:g?.[2]}],links:[{rel:"canonical",href:"/service/"+g?.[0]}]}),
component: Guide});
function Guide(){
const [id,title,intro,challenge,method,delivery,start,q,a,n]=Route.useLoaderData();
const book=projects[n-1];
return <PageShell eyebrow="Working together" title={title} intro={intro}>
<div className="folio-copy">
<h2>Where we begin</h2><p>{challenge}</p><h2>How we work</h2><p>{method}</p>
<h2>What you receive</h2><p>{delivery}</p>
{book && !book.confidential && <a href={'/portfolio/'+book.id}>Read the case study · {book.title} →</a>}
<h2>{q}</h2><p>{a}</p><h2>What to send first</h2><p>{start}</p>
<a href={'/contact?service='+id}>Discuss your project →</a> <a href="/investment">Explore pricing →</a>
</div></PageShell>}

import {createFileRoute} from "@tanstack/react-router";
import {PageShell} from "@/components/site/PageShell";
import {useState} from "react";
export const Route=createFileRoute("/investment")({component:Page,head:()=>({meta:[{title:"What will your book cost? | The Writing Bureau"},{name:"description",content:"Estimate a ghostwriting budget in US dollars. Your written proposal will confirm the scope, timetable, revisions and total fee."}],links:[{rel:"canonical",href:"/investment"}]})});
function Page(){const [words,set]=useState("40000");const n=Number(words);const usd=(v:number)=>v.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:0});return <PageShell eyebrow="Pricing" title="What will your book cost?" intro="Estimate a ghostwriting budget in US dollars. Your written proposal will confirm the scope, timetable, revisions and total fee."><div className="folio-copy">
<section className="bg-secondary p-6 sm:p-10"><label className="grid gap-3">Estimated manuscript length in words<input className="p-3 bg-background border border-border w-full" type="number" min="1" inputMode="numeric" max="9999999" value={words} onChange={e=>set(e.target.value)}/></label>
<div aria-live="polite">{Number.isInteger(n)&&n>0&&n<=9999999?<><h2>{usd(n*.07)} to {usd(n*.08)}</h2><p>At $0.07 to $0.08 per word for drafting. Research, source material and narrative complexity affect the quote.</p><a href={"/contact?service=writing&words="+n}>Discuss this estimate →</a></>:<p>Enter a whole number between 1 and 9,999,999.</p>}</div></section>
<h2>What changes the fee?</h2>
<p>A clear outline and organised research give us a starting point. A memoir built from interviews may involve more time sorting events, checking details and developing a voice sample. Tell us what you already have so we can price the work that remains.</p>
<h2>Writing samples and outlines</h2><p>A short paid writing test starts at $40. We agree on a passage and the voice you want to hear. If you need a plan for the whole book, a standalone chapter outline typically costs $500 to $700. These are separate options and are excluded from the calculator.</p>
<h2>Editing an existing draft</h2>
<p>For a developmental edit, we look at the structure, pacing and gaps in your manuscript. For proofreading, we check a near-final draft for errors. Share your word count and the stage you’ve reached so we can recommend the right level of editing.</p>
<a href="/service/developmental-editing">Explore manuscript editing →</a>
<h2>Preparing for publication</h2>
<p>Print interiors, ebook formatting, cover design and translation are quoted separately. Tell us which editions you need, your publishing platform and whether the manuscript includes illustrations, tables or workbook pages.</p>
<a href="/service/kdp-formatting">Explore formatting →</a>
<h2>How milestones work</h2>
<p>For a full book, a proposal might divide the work into an outline, sample chapter, chapter groups and final revisions. We agree in writing on the fee, due date, feedback rounds and payment for each stage before drafting begins.</p>
<a href="/contact">Ask for a tailored quote →</a></div></PageShell>}
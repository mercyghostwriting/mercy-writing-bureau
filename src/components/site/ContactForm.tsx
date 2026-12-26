import {guides} from "@/data/guides";
import {projects} from "@/data/content";
import { CONTACT_EMAIL } from "@/data/content";
import { useState } from "react";

const direct = import.meta.env.VITE_ENQUIRY_DELIVERY === "formsubmit";
const field = "w-full min-w-0 max-w-full border border-input bg-card p-3 text-foreground";

export function ContactForm({ initialService,book,words }: { initialService: string;book?:string;words?:string }) {
  const project=projects.find(x=>x.id===book);
  const [draft,setDraft]=useState("");
  const [service,setService]=useState(initialService==="sample"?"Writing sample":initialService==="translation"?"Translation":initialService==="writing"?"Book writing":guides.find(g=>g[0]===initialService)?.[1]||"");

  const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const mailLink = (body:string)=>`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(service+" enquiry")}&body=${encodeURIComponent(body)}`;

  async function sendEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(status==='sending')return;
    const data = new FormData(event.currentTarget);
    const details = [
      `Name: ${data.get("name")}`,
      `Reply email: ${data.get("email")}`,
      `Service: ${service}`,
      ...(service === "Translation" ? [`Languages: ${data.get("languages")}`] : []),
      "Stage: "+data.get("stage"), "Words: "+(data.get("words")||"Unknown"),"Target date: "+(data.get("deadline")||"Flexible"),
      "",
      String(data.get("details")),
    ].join("\n");
    setDraft(details);
    if (!direct) {
      window.location.href=mailLink(details);
      return;
    }
    if (data.get("_honey")) {setStatus("error");return;}
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),20000);
    setStatus("sending");
    try {
      const response=await fetch("https://formsubmit.co/ajax/"+CONTACT_EMAIL,{
        method:"POST", signal:ctrl.signal, credentials:"omit",
        headers:{Accept:"application/json","Content-Type":"application/json"},
        body:JSON.stringify({
          name:String(data.get("name")).trim(),
          email:String(data.get("email")).trim(),
          message:details,
          _subject:"Mercy Writes | New book enquiry",
          _template:"table"
        })
      });
      const result=await response.json();
      if(!response.ok || ![true,"true"].includes(result.success) || /activat|confirm your email/i.test(result.message||"")) throw Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }
  if(status==="sent")return <div role="status" className="py-8">
    <h2 className="font-display text-3xl">Thank you for telling me about your book.</h2>
    <p className="my-5">Your enquiry was submitted. I’ll reply to the email address you provided.</p>
    <button type="button" className="underline" onClick={()=>{setDraft("");setStatus("idle")}}>Send another enquiry</button>
  </div>;

  return (
    <form action={direct?"https://formsubmit.co/"+CONTACT_EMAIL:undefined} method="post" onSubmit={sendEnquiry} aria-busy={status==="sending"} onChange={()=>{setDraft("");if(status==="error")setStatus("idle")}} className="grid content-start gap-5">
      {direct && <input type="hidden" name="_subject" value="Mercy Writes | New book enquiry" />}
      <fieldset disabled={status==="sending"} className="grid min-w-0 gap-5">
      {direct&&<input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off"/>}
      <label className="grid gap-2">
        Name
        <input name="name" maxLength={100} pattern=".*\S.*" autoComplete="name" className={field} required />
      </label>
      <label className="grid gap-2">
        Email
        <input name="email" type="email" autoComplete="email" className={field} required />
      </label>
      <label className="grid gap-2">
        Service
        <select
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className={field}
          required
        >
          <option value="">Choose a service</option>
          <option>Writing sample</option>
          {guides.filter(g=>g[0]!=="translation").map(g=><option key={g[0]}>{g[1]}</option>)}
          <option>Book writing</option>
          <option>Editing &amp; publishing</option>
          <option>Translation</option>
          <option>Help choosing a service</option>
        </select>
      </label>
      {service === "Translation" && (
        <label className="grid gap-2">
          Source and target languages
          <input name="languages" className={field} placeholder="e.g. French to English" required />
        </label>
      )}
      <label className="grid gap-2">
        Project stage<select name="stage" className={field}>{["Exploring options","Idea or notes","Outline","Partial manuscript","Complete draft","Ready to publish"].map(x=><option key={x}>{x}</option>)}</select></label>
      <div className="grid gap-4 lg:grid-cols-2"><label className="grid gap-2">Word count (optional)<input className={field} type="number" min="1" name="words" defaultValue={words && /^\d{1,7}$/.test(words)?words:""}/></label><label className="grid gap-2">Target date (optional)<input className={field} type="date" name="deadline"/></label></div>
      <label className="grid gap-2">Project details
        <textarea
          name="details" maxLength={4500}
          rows={6} defaultValue={project&&service==="Writing sample"?"Could I read an approved excerpt from "+(project.confidential?project.genre:project.title)+" or a similar project?":""}
          className={field}
          placeholder="What are you working on? Add the word count or deadline if you know it."
          required
        />
      </label>
      {direct&&<p className="text-sm text-muted-foreground">FormSubmit processes this message for delivery and retains it for 30 days. Please leave out sensitive details. <a href="/privacy" className="underline">Privacy policy</a></p>}
      <button className="bureau-button inline-flex justify-self-start" type="submit">{status==="sending"?"Sending…":direct?"Send enquiry →":"Open email draft ↗"}</button>
      </fieldset>
      {direct && <p className="text-sm break-words">Prefer to email me directly? <a className="underline" href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>}
      {!direct&&<p className="text-sm text-muted-foreground">Review and send the draft in your email app.</p>}
      {draft&&status!=="sending"&&<div role="status" className="grid gap-3">
        <p>{direct?"I couldn’t confirm delivery. Your message is still here.":"If your email app didn’t open, copy your message below."}</p>
        {direct && <button type="button" className="underline text-left" onClick={e=>{const form=e.currentTarget.form;if(form?.reportValidity()) form.submit()}}>Retry on FormSubmit ↗</button>}
        <a className="underline break-all" href={mailLink(draft)}>Email {CONTACT_EMAIL}</a>
        <textarea aria-label="Copy your enquiry" readOnly value={draft} onFocus={e=>e.target.select()} rows={7} className={field}/>
      </div>}
    </form>
  );
}

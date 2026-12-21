import {guides} from "@/data/guides";
import {projects} from "@/data/content";
import { CONTACT_EMAIL } from "@/data/content";
import { useState } from "react";

const field = "w-full min-w-0 max-w-full border border-input bg-card p-3 text-foreground";

export function ContactForm({ initialService,book,words }: { initialService: string;book?:string;words?:string }) {
  const project=projects.find(x=>x.id===book);
  const [draft,setDraft]=useState("");
  const [service,setService]=useState(initialService==="sample"?"Writing sample":initialService==="translation"?"Translation":initialService==="writing"?"Book writing":guides.find(g=>g[0]===initialService)?.[1]||"");

  function openEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(service + " enquiry")}&body=${encodeURIComponent(details)}`;
  }

  return (
    <form onSubmit={openEmail} className="grid content-start gap-5">
      <label className="grid gap-2">
        Name
        <input name="name" autoComplete="name" className={field} required />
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
          name="details"
          rows={6} defaultValue={project&&service==="Writing sample"?"Could I read an approved excerpt from "+(project.confidential?project.genre:project.title)+" or a similar project?":""}
          className={field}
          placeholder="What are you working on? Add the word count or deadline if you know it."
          required
        />
      </label>
      <button className="bureau-button inline-flex justify-self-start" type="submit">
        Open email draft ↗
      </button>
      <p className="text-sm text-muted-foreground">
        This opens a draft in your email app so you can review and send it.
      </p>
    {draft&&<div role="status"><p>If your app didn’t open, copy this draft into an email to {CONTACT_EMAIL}. You still need to send it.</p><textarea aria-label="Copy your enquiry" readOnly value={draft} onFocus={e=>e.target.select()} rows={7} className={field}/></div>}</form>
  );
}

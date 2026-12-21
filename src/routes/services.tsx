import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { guides } from "@/data/guides";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Writing, Editing & Translation Services | The Writing Bureau" },
      {
        name: "description",
        content:
          "Book ghostwriting, memoir writing, developmental editing, proofreading and KDP formatting, and translation for manuscripts and documents.",
      },
      { property: "og:title", content: "Writing, Editing & Translation Services" },
      {
        property: "og:description",
        content: "Book writing, editing, publishing support and translation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

const serviceDetails: Record<string, string> = {
  nonfiction:
    "Bring your notes, recordings, or research. We’ll identify the reader, organize your ideas into chapters, and develop the draft around what readers need to understand.",
  "business-books":
    "Use examples from your own work to explain how your approach works in practice. We’ll build the book around the decisions or problems you can help readers with.",
  memoir:
    "We can start with interviews, journals, or fragments of a draft. Together we’ll decide which memories belong in the book and how to handle sensitive details.",
  fiction:
    "Bring a premise, outline, or partial draft. We’ll agree on voice, point of view, and character arcs before drafting in milestones.",
  thrillers:
    "I’ll track what readers know, when they learn it, and whether the clues support the reveal.",
  "book-outlines":
    "You’ll get a chapter plan you can draft from, with the purpose of each chapter and notes on where the story or argument needs more development.",
  "developmental-editing":
    "I’ll identify where the structure, pacing, or argument needs work and give you a sequence for tackling revisions.",
  proofreading:
    "I’ll review the prose for clarity and consistency. For a draft ready for its final pass, proofreading focuses on errors and inconsistencies.",
  "kdp-formatting":
    "Tell me your trim size and intended formats so we can agree on the print and ebook files you need.",
};

function ServicesPage(){
return <PageShell eyebrow="Our services" title="Where does your book need help?" intro="Choose the challenge closest to yours. Each guide explains how we work, what to send and what you can expect back.">
<div className="folio-grid">{guides.map(([id,title,intro])=><a key={id} href={'/service/'+id}><h2>{title}</h2><p>{intro}</p><b>Explore service →</b></a>)}</div></PageShell>}

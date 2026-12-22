import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { benefits } from "@/data/content";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About the Ghostwriter | Fiction & Nonfiction Book Writer for Hire" },
      {
        name: "description",
        content:
          "Meet the professional ghostwriter behind the studio: how I develop ideas, capture your voice, and deliver publishing-ready manuscripts across fiction and nonfiction.",
      },
      { property: "og:title", content: "About the Ghostwriter" },
      {
        property: "og:description",
        content:
          "How I develop ideas, capture your voice, and deliver publishing-ready manuscripts across fiction and nonfiction.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <div className="mx-auto max-w-6xl">
          <section className="grid items-center md:grid-cols-2">
            <div className="px-6 py-10 lg:px-12">
              <p className="eyebrow">Founder · The Writing Bureau</p>
              <h1 className="font-display text-5xl lg:text-7xl mt-5">Meet Mercy</h1>
              <div className="about-bio space-y-5 mt-7">
                <p>When someone tells me they have a book in them, I like to ask which part they’ve already told a friend. Often, that’s where I first hear the voice the book needs.</p>
                <p>I’m Mercy Oyedele, founder of The Writing Bureau. Over seven years of writing and editing, I’ve worked with people who arrived with a single memory, a folder of recordings or a manuscript they’d been revising for years.</p>
                <p>I started the agency because I wanted authors to have a place to bring that unfinished work. You can come to us while you’re still deciding what the book is about.</p>
              </div>
              <div className="editorial-actions">
                <Link to="/contact" className="bureau-button inline-flex">Discuss your book ↗</Link>
                <Link to="/portfolio" className="editorial-link">Explore our work</Link>
              </div>
            </div>
            <img src="/mercy-ivory.webp" width={1000} height={1423} fetchPriority="high"
              alt="Mercy Oyedele in burgundy glasses and a white turtleneck"
              className="block w-full h-auto object-contain" />
          </section>
          <div className="px-6 lg:px-12">
          <div className="folio-copy py-10">
            <h2>What I listen for</h2>
            <p>One author came to me with a memoir about grief. When she read the manuscript, she cried. She told me we’d captured what she had been trying to say. What mattered to her was hearing herself on the page.</p>
            <p>That experience stays with me when I’m reading an interview transcript. I pay attention to the words someone uses twice, the moment they pause and the detail they remember most clearly. Sometimes a phrase that looks untidy in a transcript is the one I’d fight to keep in a chapter.</p>
            <h2>How we shape a book together</h2>
            <p>I lead the editorial work at The Writing Bureau. For a novel, we might spend our first exchange exploring why a character makes a particular choice. For a business book, I’ll ask you to walk me through a time you used the advice you’re giving your reader. Those conversations help us decide what the opening chapter needs to do.</p>
            <p>Once we have a direction, we share an outline or a sample passage for you to respond to. If a sentence feels too formal, tell us how you’d say it aloud. If a memory belongs off the record, we leave it out. We carry those decisions into the next draft.</p>
            <h2>Beyond the last chapter</h2>
            <p>Some authors come back for a structural edit, a final proofread or help preparing their files for print and ebook. Others take the manuscript straight to their own publisher. We’ll agree on the handover early so you know exactly what you’ll receive.</p>
            <p>I’m also part of <a href="https://theintercontinentalatelier.org/" target="_blank" rel="noopener noreferrer">Intercontinental Atelier</a>.</p>
            <p>If you’re wondering where to begin, send me the part you keep coming back to. We can start there.</p>
            <Link to="/contact">Tell me about your idea →</Link>
          </div>
          </div>
          <div className="mx-6 mb-16 border-t border-border pt-14">
            <h2 className="font-display text-3xl">How I Work</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 border-b border-border pb-4 text-sm leading-relaxed"
                >
                  <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

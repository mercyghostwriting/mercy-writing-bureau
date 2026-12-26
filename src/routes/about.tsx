import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { benefits } from "@/data/content";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "Meet Mercy Matthew Oyedele | Mercy Writes" },
      {
        name: "description",
        content:
          "Meet Mercy Matthew Oyedele, the ghostwriter and editor behind Mercy Writes. Learn how I shape ideas and preserve each author’s voice.",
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
              <p className="eyebrow">Founder · Mercy Writes</p>
              <h1 className="font-display text-5xl lg:text-7xl mt-5">Meet Mercy</h1>
              <div className="about-bio space-y-5 mt-7">
                <p>When someone tells me they have a book in them, I like to ask which part they’ve already told a friend. Often, that’s where I first hear the voice the book needs.</p>
                <p>I’m Mercy Matthew Oyedele, the writer and founder behind Mercy Writes. Over seven years of writing and editing, I’ve worked with people who arrived with a single memory, a folder of recordings or a manuscript they’d been revising for years.</p>
                <p>You’ll work directly with me, from the first questions about your idea to the last round of revisions. You can reach out while you’re still deciding what the book is about.</p>
              </div>
              <div className="editorial-actions">
                <Link to="/contact" className="bureau-button inline-flex">Discuss your book ↗</Link>
                <Link to="/portfolio" className="editorial-link">Explore my work</Link>
              </div>
            </div>
            <img src="/mercy-ivory.webp" width={1000} height={1423} fetchPriority="high"
              alt="Mercy Matthew Oyedele in burgundy glasses and a white turtleneck"
              className="block w-full h-auto object-contain" />
          </section>
          <div className="px-6 lg:px-12">
          <div className="folio-copy py-10">
            <h2>What I listen for</h2>
            <p>When I read an interview transcript, I try to hear the person speaking. I pay attention to the words someone uses twice, the moment they pause and the detail they remember most clearly. Sometimes a phrase that looks untidy in a transcript is the one I’d fight to keep in a chapter.</p>
            <h2>How we shape a book together</h2>
            <p>I write and edit each project I take on. For a novel, we might spend our first exchange exploring why a character makes a particular choice. For a business book, I’ll ask you to walk me through a time you used the advice you’re giving your reader. Those conversations help us decide what the opening chapter needs to do.</p>
            <p>Once we have a direction, I share an outline or a sample passage for you to respond to. If a sentence feels too formal, tell me how you’d say it aloud. If a memory belongs off the record, I leave it out. I carry those decisions into the next draft.</p>
            <h2>Beyond the last chapter</h2>
            <p>Some authors come back for a structural edit, a final proofread or help preparing their files for print and ebook. Others take the manuscript straight to their own publisher. We’ll agree on the handover early so you know exactly what you’ll receive.</p>
            <p>I founded The Writing Bureau and now work under my personal brand, Mercy Writes. I’m also part of <a href="https://theintercontinentalatelier.org/" target="_blank" rel="noopener noreferrer">Intercontinental Atelier</a>.</p>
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

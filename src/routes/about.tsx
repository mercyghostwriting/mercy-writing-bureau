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
      <main className="px-5 py-16 lg:px-8 lg:pt-3 lg:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="about-spread">
            <div>
              <h1>Meet Mercy, founder of The Writing Bureau</h1>
              <div className="about-bio space-y-4">
<p>I’m Mercy. I started The Writing Bureau to help people write books they can recognise as their own. Over seven years of ghostwriting and editing, I’ve worked with authors who brought me everything from a single memory to a complete manuscript.</p>
<p>One memoir taught me how much can depend on the smallest choices. The author was writing about grief. When she read the manuscript, she cried because she could hear her own voice in the pages. That’s why I ask which words you’d use, where a memory feels uncertain and what you want to leave out.</p>
<p>I lead the editorial work and answer enquiries personally. With a novel, we might spend our first exchange untangling a character’s decision. With a business book, I’ll ask for a real example of the lesson you want readers to take away. Those details give us a place to start.</p></div>
              <div className="editorial-actions">
                <Link to="/contact" className="bureau-button inline-flex">
                  Discuss your book ↗
                </Link>
                <Link to="/portfolio" className="editorial-link">
                  View my portfolio
                </Link>
              </div>
            </div>
            <img
              src="/mercy-about.webp"
              width={720}
              height={960}
              alt="Mercy, founder of The Writing Bureau"
            />
          </div>

          <div className="mt-24 border-t border-border pt-14">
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

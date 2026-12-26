import { ClientReviews } from "@/components/site/ClientReviews";
import { faqs } from "@/data/content";
import { PortfolioReel } from "@/components/site/PortfolioReel";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Mercy Writes | Mercy Matthew Oyedele, Ghostwriter & Book Editor" },
      {
        name: "description",
        content:
          "Professional ghostwriting services for authors, entrepreneurs and coaches. Fiction and nonfiction book ghostwriting, memoir writing, developmental editing and KDP publishing support.",
      },
      {
        property: "og:title",
        content: "Mercy Writes | Mercy Matthew Oyedele, Ghostwriter & Book Editor",
      },
      {
        property: "og:description",
        content:
          "Your story, professionally written in your voice. Business books, memoirs, personal development and fiction ghostwriting, editing and publishing support.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mercy-writing-bureau.vercel.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mercy-writing-bureau.vercel.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Mercy Matthew Oyedele", alternateName: "Mercy Writes",
          description:
            "Professional book ghostwriting, developmental editing and publishing support for fiction and nonfiction authors.",
          jobTitle: "Ghostwriter, Book Editor and Manuscript Consultant",
        }),
      },
    ],
  }),
});

const reasons = [
  [
    "I help you decide where to begin",
    "Send me a chapter, a voice note or the outline you’ve been carrying around for months. I’ll tell you what’s already working, where a reader might get lost and which part deserves attention first. Sometimes the most useful first step is a chapter plan. Sometimes it’s a close edit of the pages you already have."
  ],
  [
    "You hear your voice early",
    "I listen for the way you tell a story, including where you pause, what makes you laugh and which words you’d never use. You can review a sample chapter early and point to any line that sounds unlike you. Those decisions guide the rest of the draft."
  ],
  [
    "I plan around the reader",
    "A memoir might open on the day everything changed, even if the family history goes back decades. A business book might start with a decision your reader faces every week. I explain what each chapter contributes and why it belongs where it does, so you can see how the whole book will work."
  ],
  [
    "You stay involved in the decisions",
    "You and I agree on milestones and review points before drafting. As you read each section, you can correct a detail, flag a change in tone or ask me to slow down a scene. I carry that feedback into the next chapters and revisit earlier pages when a decision affects the whole book."
  ],
  [
    "Your private material stays in your hands",
    "Before I write about a sensitive experience, you and I agree on which details belong in the book, which names should change and what you want kept off the page. I can work under an NDA and use written questions when you’d prefer to answer in your own time."
  ],
  [
    "I work with the draft you have",
    "If the middle of your novel drags, I look at what changes from scene to scene. If a practical guide keeps circling the same point, I trace the repetition across chapters. You’ll know which changes affect the structure and which can be handled in a line edit or proofread."
  ],
  [
    "I ask before filling in the gaps",
    "A missing date, a half-remembered conversation or a claim without a source can change how a chapter reads. I bring those questions back to you. For nonfiction, I distinguish what you remember firsthand from what needs supporting material or a more careful choice of words."
  ],
  [
    "I plan for the edition you want to publish",
    "A paperback, a Kindle edition and a workbook ask different things of a page. You and I agree on the files you need at the outset. When formatting is included, I prepare chapter openings, navigation, front and back matter, and the space readers need to complete exercises."
  ]
] as const;

function Home() {
  return (
    <div className="editorial-home">
      <SiteNav />
      <main>
        <section className="editorial-hero">
          <div className="editorial-hero-grid">
            <div className="editorial-hero-copy">
              <p className="editorial-label">Hello, I’m Mercy Matthew Oyedele.</p>
              <h1>
                I write books that <em>sound like you.</em>
              </h1>
              <p>
                I’m the ghostwriter and book editor behind Mercy Writes. For seven years, I’ve helped authors turn memories, research and unfinished drafts into books they’re proud to put their names on.
              </p>
              <div className="editorial-actions">
                <Link className="bureau-button" to="/contact">
                  Work with me
                </Link>
                <Link className="editorial-link" to="/portfolio">
                  Browse the portfolio
                </Link>
              </div>
            </div>
            <img
              src="/mercy-writing.webp"
              width={1774}
              height={887}
              alt="Mercy writing at her desk beside a window"
              fetchPriority="high"
            />
          </div>
        </section>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-3 px-6 py-7 bg-primary text-primary-foreground text-sm"><span>7 years of writing experience</span><a href="/portfolio" className="underline">20+ book projects</a><span>NDAs available on request</span></div>
        <section className="editorial-work">
          <div className="editorial-wrap">
            <div className="editorial-section-head">
              <h2>Selected book projects</h2>
              <Link className="editorial-link" to="/portfolio">
                View portfolio ↗
              </Link>
            </div>
            <PortfolioReel />
          </div>
        </section>
        <section className="editorial-wrap grid items-center gap-8 py-12 md:grid-cols-[1fr_2fr] md:gap-14" aria-labelledby="intro-title">
  <img src="/mercy-ivory.webp" width={1000} height={1423} loading="lazy" alt="Mercy Matthew Oyedele" className="w-full max-w-sm mx-auto h-auto"/>
  <div><p className="eyebrow">Meet Mercy</p>
  <h2 id="intro-title">The writer behind Mercy Writes</h2>
  <p className="my-5 max-w-xl leading-relaxed">I’m Mercy Matthew Oyedele, a ghostwriter, editor and manuscript consultant. You can send me a voice note, a pile of research or a first draft. I’ll read or listen closely, then show you where I’d begin and why.</p>
  <Link className="editorial-link" to="/about">Get to know me →</Link></div>
</section>
<section className="editorial-wrap editorial-services" aria-labelledby="service-heading">
          <h2 id="service-heading">Where are you in the process?</h2>
          <div className="folio-grid mt-10">
<a href="/service/book-outlines"><h3>I have an idea</h3><p>Bring the notes, voice recordings or memories you’ve collected. Together, we’ll decide where the book begins and what belongs in each chapter.</p><b>Plan my book →</b></a>
<a href="/service/developmental-editing"><h3>I have a draft</h3><p>Find out where readers lose the thread, which scenes deserve more space and what to tackle in your next revision.</p><b>Review my draft →</b></a>
<a href="/service/kdp-formatting"><h3>I’m ready to publish</h3><p>Prepare a finished manuscript for print or ebook, from the opening pages to the last chapter and author bio.</p><b>Prepare my files →</b></a></div>
<div className="flex flex-wrap gap-8 mt-8"><a className="editorial-link" href="/services">All services →</a><a className="editorial-link" href="/service/translation">Translation →</a><a className="editorial-link" href="/investment">Estimate your budget →</a></div></section>
        
        <section className="editorial-wrap why-bureau" aria-labelledby="why-bureau-title">
          <div className="why-bureau-lead">
            <h2 id="why-bureau-title">Why authors work with me</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              You know what you want readers to take away from your book. My job is to help you
              decide what belongs on the page, how to tell it and where your reader needs more
              from you. Here’s how you and I work together from the first notes to the final chapter.
            </p>
          </div>
          <div className="why-bureau-points">
            {reasons.map(([title, detail]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          <Link to="/contact" className="editorial-link mt-5 inline-block">
            Tell me about your book ↗
          </Link>
        </section>
        <section className="editorial-wrap client-reviews" style={{display:"block"}} aria-labelledby="client-reviews-title">
<p className="eyebrow">Client reviews</p>
<h2 className="mb-9" id="client-reviews-title">What authors say about me</h2>
<ClientReviews featured />
<div className="mt-9 flex flex-wrap items-center gap-6">
<Link className="bureau-button inline-flex" to="/testimonials">Read all 11 reviews →</Link>

</div></section>
<section className="editorial-wrap flex flex-wrap items-center justify-between gap-6 py-10 border-y border-border">
<div><h2>What will your book cost?</h2><p className="mt-3">Enter your word count for a drafting estimate in US dollars.</p></div>
<Link to="/investment" className="bureau-button inline-flex">Estimate my budget →</Link>
</section>
<section className="editorial-wrap py-12">
  <h2>How I work</h2><p className="mt-4 mb-6 max-w-2xl leading-relaxed">Start with a written brief or a voice note. I’ll map out the chapters, share a sample for your feedback and deliver the manuscript in agreed stages.</p>
  <div className="flex gap-6 flex-wrap"><Link className="editorial-link" to="/process">See my six steps →</Link><Link className="editorial-link" to="/resources">Visit The Author’s Desk →</Link></div>
</section>
<section id="faq" className="editorial-wrap homepage-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Questions authors ask before we begin</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl">
                  {q}
                  <span aria-hidden="true" className="text-accent group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
          <Link to="/contact" className="editorial-link mt-6 inline-block">
            Tell me about your book ↗
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { projects } from "@/data/content";

export const Route = createFileRoute("/testimonials")({
  component: TestimonialsPage,
  head: () => ({
    meta: [
      { title: "Client Testimonials | The Writing Bureau" },
      {
        name: "description",
        content:
          "What authors, entrepreneurs and coaches say about working with The Writing Bureau on their book projects.",
      },
      { property: "og:title", content: "Client Testimonials" },
      {
        property: "og:description",
        content: "In my clients' words — feedback from authors and business owners.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
});

function TestimonialsPage() {
  return (
    <PageShell eyebrow="Testimonials" title="Hear it from our authors">
      <section className="client-reviews">
        <div>
          <h2 className="font-display text-3xl">An author’s experience</h2>
          <p className="mt-3">Gothic personal memoir</p>
        </div>
        <video
          controls
          playsInline
          preload="none"
          poster="/client-testimonial.webp"
          aria-label="Client testimonial"
        >
          <source src="/client-testimonial.mp4" type="video/mp4" />
        </video>
      </section>

      <div className="folio-copy mt-16"><h2>What happened after delivery</h2><p>Project notes from Mercy</p>{projects.filter(x=>x.outcome).map(x=><section key={x.id}><h2>{x.title}</h2><p>{x.outcome}</p><a href={'/portfolio/'+x.id}>Read the project story →</a></section>)}</div></PageShell>
  );
}

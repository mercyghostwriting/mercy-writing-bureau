import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ContactForm } from "@/components/site/ContactForm";
import { ContactIcons } from "@/components/site/ContactIcons";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  validateSearch: (search: Record<string, unknown>) => ({
service: typeof search.service==="string"?search.service:undefined,
book: typeof search.book==="string"?search.book:undefined,
words: typeof search.words==="string"||typeof search.words==="number"?String(search.words):undefined,
}),
  head: () => ({
    meta: [
      { title: "Contact | Hire a Professional Book Ghostwriter" },
      {
        name: "description",
        content:
          "Tell us about your book idea, word count and publishing goals. We’ll review the details and recommend the best next step for your manuscript.",
      },
      { property: "og:title", content: "Contact The Writing Bureau" },
      {
        property: "og:description",
        content: "Send your book idea and goals — We’ll recommend the right next step.",
      },
      { property: "og:image", content: "https://mercy-writing-bureau.vercel.app/footer-books.webp" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  const { service,book,words } = Route.useSearch();
  return (
    <PageShell
      eyebrow="Contact"
      title="Tell Us About Your Project"
      intro="Share a few details about your book, draft, or translation project so we can advise on scope and timing."
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <div className="overflow-hidden border border-border bg-secondary/40">
            <img
              src="/footer-books.webp"
              alt="Open books with pages turning against a burgundy background"
              loading="lazy"
              width={736}
              height={400}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="mt-6">
            <ContactIcons />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Every enquiry is answered personally and kept confidential. NDAs available on request.
          </p>
        </div>
        <ContactForm
          key={[service,book,words].join()} book={book} words={words}
          initialService={service || ""}
        />
      </div>
    </PageShell>
  );
}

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
      { property: "og:image", content: "https://mercy-writing-bureau.vercel.app/project-stacks.webp" },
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
      fullBleed
      eyebrow="Contact"
      title="Tell Us About Your Project"
      intro="Share a few details about your book, draft, or translation project so we can advise on scope and timing."
    >
      <div className="grid md:grid-cols-[46%_minmax(0,1fr)] lg:grid-cols-2">
        <div className="relative order-last aspect-[2/3] overflow-hidden bg-secondary md:order-first md:aspect-auto md:self-stretch">
          <img
            src="/project-stacks.webp"
            alt="Two tall stacks of well-worn books in soft window light"
            className="absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
        </div>
        <div className="mx-auto w-full min-w-0 max-w-2xl px-5 py-10 md:px-7 lg:px-12 lg:py-14">
          <ContactForm
            key={[service, book, words].join()}
            book={book}
            words={words}
            initialService={service || ""}
          />
          <div className="mt-7 border-t border-border pt-5">
            <ContactIcons />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Every enquiry is answered personally and kept confidential. NDAs available on request.
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

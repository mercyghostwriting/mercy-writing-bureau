import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CONTACT_EMAIL } from "@/data/content";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
  head: () => ({
    meta: [
      { title: "Privacy Policy | Professional Ghostwriting Services" },
      {
        name: "description",
        content:
          "How enquiry details, manuscripts, and client materials are handled and kept confidential by this ghostwriting service.",
      },
      { property: "og:title", content: "Privacy Policy" },
      {
        property: "og:description",
        content: "How client materials and enquiry details are handled and kept confidential.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="mx-auto max-w-3xl px-5 py-20 lg:py-28">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl">Privacy Policy</h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p>I use your name, email and book details to respond to your enquiry. I do not sell this information.</p>
          <p>
            Manuscripts, notes, recordings, and any material you send remain your property and are
            stored privately. Work is only shown publicly with your written permission.
          </p>
          {import.meta.env.VITE_ENQUIRY_DELIVERY === "formsubmit" ?
          <p>When you select Send enquiry, FormSubmit receives your name, email and project information to deliver the message to me. FormSubmit keeps submissions for 30 days. <a className="underline" href="https://formsubmit.co/privacy.pdf">Read its privacy policy</a>. You may also email me directly.</p> :
          <p>The form opens a draft in your email app. I receive it only when you send it.</p>}
          <p>Please leave sensitive material out of your first message. You can contact me to request correction or deletion of your enquiry.</p>
          <p>Questions about this policy can be sent to {CONTACT_EMAIL}.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

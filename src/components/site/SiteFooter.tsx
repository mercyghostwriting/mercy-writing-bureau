import { CONTACT_EMAIL } from "@/data/content";
import { Link } from "@tanstack/react-router";
import { ContactIcons } from "./ContactIcons";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["About Me", "/about"],
  ["How I Work", "/process"],
  ["Portfolio", "/portfolio"],
  ["Rates & Process","/investment"], ["Resources","/resources"], ["Testimonials","/testimonials"], ["FAQ", "/"],
  ["Work With Me", "/contact"],
] as const;

export function SiteFooter() {
  return (
    <footer className="bureau-colophon">
      <video
        className="footer-books"
        src="/footer-books.mp4"
        poster="/footer-books.webp"
        autoPlay
        muted
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="editorial-wrap">
        <div className="bureau-footer-directory">
          <div>
            <Link to="/" className="colophon-name">
              Mercy Writes<span>.</span>
            </Link>
            <p className="mt-5">Mercy Matthew Oyedele · Ghostwriter &amp; Book Editor</p>
            <ContactIcons showCall={false} />
            <details className="mt-4 text-sm"><summary className="cursor-pointer">Professional profiles</summary><div className="flex flex-wrap gap-x-6">
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.fiverr.com/s/gvNkg9Y" target="_blank" rel="noopener noreferrer">Fiverr <span aria-hidden="true" className="ml-1">↗</span></a>
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.upwork.com/freelancers/~0172761836fe698536?mp_source=share" target="_blank" rel="noopener noreferrer">Upwork <span aria-hidden="true" className="ml-1">↗</span></a>
            </div></details>
            <a className="mt-4 inline-block break-all text-sm underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <p className="mt-5 text-sm font-normal">I’m part of <a className="underline underline-offset-4" href="https://theintercontinentalatelier.org/" target="_blank" rel="noopener noreferrer">Intercontinental Atelier</a>.</p>
          </div>
          <div>
            <h2>Services</h2>
            <Link to="/service/$serviceId" params={{ serviceId: "nonfiction" }}>
              Book ghostwriting
            </Link>
            <Link to="/service/$serviceId" params={{ serviceId: "developmental-editing" }}>
              Manuscript editing
            </Link>
            <Link to="/service/$serviceId" params={{ serviceId: "translation" }}>
              Translation
            </Link>
            <Link to="/service/$serviceId" params={{ serviceId: "kdp-formatting" }}>
              Book formatting
            </Link>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            {links.map(([label, to]) => (
              <Link key={label} to={to} hash={label === "FAQ" ? "faq" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="colophon-meta">
          <p>© {new Date().getFullYear()} Mercy Writes</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV = [
  { label: "Home", to: "/" },
  {
    label: "Services",
    to: "/services",
  },
  {
    label: "About Me",
    to: "/about",
  },
  {
    label: "Testimonials",
    to: "/testimonials",
  },
  {
    label: "Portfolio",
    to: "/portfolio",
  },
  {label:"Rates & Process",to:"/investment"},
  {label:"Resources",to:"/resources"},
  { label: "Work With Me", to: "/contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`bureau-masthead sticky top-0 z-50 bg-background border-b border-border ${scrolled ? "backdrop-blur-md" : ""}`}>
      <style>{`
        .bureau-masthead nav.visible-links {display:flex;align-items:center;justify-content:space-between;gap:1rem;padding: .65rem 2vw}
        .bureau-masthead nav.visible-links ul {display:flex;align-items:center;gap:clamp(.1rem, .35vw, .5rem)}
        .bureau-masthead nav.visible-links ul a {display:flex;align-items:center;justify-content:center;min-height:44px;padding:.45rem .32rem;font-size:.84rem;text-align:center}
        .bureau-masthead nav.visible-links ul a:hover {text-decoration:underline;text-underline-offset:.35rem}
        @media(max-width:70rem){
          .bureau-masthead nav.visible-links {flex-direction:column;gap:.15rem;padding:.4rem .4rem .1rem}
          .bureau-masthead nav.visible-links ul {width:100%;justify-content:space-evenly;gap:0}
          .bureau-masthead nav.visible-links .bureau-symbol {width:2rem}
          .editorial-home>.bureau-masthead {position:relative;background:#100b0d}
          .editorial-home .editorial-hero-grid .editorial-hero-copy {padding-top:3rem}
        }
        @media(max-width:760px){
          .bureau-masthead {position:relative}
          .bureau-masthead nav.visible-links ul {display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
          .bureau-masthead nav.visible-links ul a {font-size:clamp(.71rem,3.1vw,.84rem);padding:.25rem .08rem;line-height:1.2;overflow-wrap:anywhere}
          .editorial-home .editorial-hero-grid img {top:0}
          .editorial-home .editorial-hero-grid .editorial-hero-copy {padding-top:min(82vw,25rem)}
        }
      `}</style>
      <nav aria-label="Main navigation" className="visible-links mx-auto max-w-6xl">
        <Link to="/" className="bureau-wordmark" aria-label="Mercy Writes home">
          <img src="/bureau-spiral.png" alt="" width={54} height={54} className="bureau-symbol" style={{borderRadius:0,objectFit:"contain",mixBlendMode:"normal",height:"auto"}} />
          <span>Mercy Writes</span>
        </Link>
        <ul>
          {NAV.map(item => (
            <li key={item.to}>
              <Link to={item.to} activeOptions={{exact:item.to === "/"}} activeProps={{className:"text-accent"}}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { projects } from "@/data/content";

export function PortfolioReel() {
  const track = useRef<HTMLDivElement>(null);
  const [interacting, setInteracting] = useState(false);

  function advance(direction: number) {
    const rail = track.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
    let target = rail.scrollLeft + direction * step;
    if (direction > 0 && rail.scrollLeft >= max - 2) target = 0;
    if (direction < 0 && rail.scrollLeft <= 2) target = max;
    rail.scrollTo({
      left: Math.max(0, Math.min(target, max)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  useEffect(() => {
    if (interacting) return;
    const timer = window.setInterval(() => {
      const bounds = track.current?.getBoundingClientRect();
      if (!bounds || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) advance(1);
    }, 3300);
    return () => window.clearInterval(timer);
  }, [interacting]);

  return (
    <div>
      <div
        ref={track}
        className="portfolio-reel"
        aria-label="Selected book projects"
        tabIndex={0}
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
        onFocus={() => setInteracting(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
        }}
      >
        {projects.map((project) => (
          <article key={project.id} className="reel-card">
            <Link to="/portfolio/$projectId" params={{ projectId: project.id }}>
              <div className="book-cover-square">
                <img src={project.coverImage} alt={project.title} loading="lazy" />
              </div>
              <h3>{project.title}</h3>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

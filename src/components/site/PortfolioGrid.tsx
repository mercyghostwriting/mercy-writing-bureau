import { Link } from "@tanstack/react-router";
import { projects } from "@/data/content";


export function PortfolioGrid() {
  return (
    <div className="grid gap-10">
      {projects.map((project) => (
        <article
          key={project.id}
          className="grid gap-7 border-t border-border py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:items-center sm:gap-12"
        >
          <div
            className={
              project.coverImage
                ? "book-cover-square"
                : "grid aspect-square place-items-center bg-secondary p-7"
            }
          >
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={`Cover of ${project.title}`}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid aspect-[3/4] w-36 place-items-center border-4 border-double border-primary-foreground/60 bg-primary p-3 text-center font-display text-lg text-primary-foreground shadow-lg"
              >
                {project.confidential ? "Confidential Project" : project.title}
              </div>
            )}
          </div>
          <div>
            <p className="eyebrow">{project.category}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              {project.confidential ? "Confidential Project" : project.title}
            </h2>
            <p className="mt-3 font-semibold">{project.service}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.overview.split("\n\n")[1]}</p>
            {project.outcome && (
              <p className="mt-5 border-l-2 border-primary pl-4 leading-relaxed">{project.outcome}</p>
            )}
            <Link
              to="/portfolio/$projectId"
              params={{ projectId: project.id }}
              className="editorial-link mt-5 inline-block text-primary"
            >
              Read case study ↗
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

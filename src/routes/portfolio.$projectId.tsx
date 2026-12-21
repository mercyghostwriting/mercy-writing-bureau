import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { getProject } from "@/data/content";

export const Route = createFileRoute("/portfolio/$projectId")({
  component: CaseStudy,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-4xl">Project not found</h1>
        <p className="mt-4 text-muted-foreground">
          That case study doesn't exist or has been removed.
        </p>
        <Link
          to="/portfolio"
          className="mt-8 inline-block text-accent underline underline-offset-4"
        >
          Back to portfolio
        </Link>
      </div>
      <SiteFooter />
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-3xl">This case study didn't load</h1>
      <Link to="/" className="mt-6 inline-block text-accent underline">
        Go home
      </Link>
    </div>
  ),
  head: ({ params }) => {
    const project = getProject(params.projectId);
    const title = project
      ? `${project.confidential ? "Confidential Project" : project.title} | Book Portfolio`
      : "Case Study | Professional Ghostwriter";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: project
            ? `${project.category} ghostwriting project. ${project.summary}`
            : "Ghostwriting case study.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "A look at the scope, approach, and deliverables behind a ghostwriting project.",
        },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/portfolio/${params.projectId}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/portfolio/${params.projectId}` }],
    };
  },
});

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="border-b border-border py-5">
      <h2 className="text-[0.7rem] tracking-[0.2em] text-accent uppercase">{label}</h2>
      {value.split("\n\n").map((paragraph) => (
        <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">{paragraph}</p>
      ))}
    </div>
  );
}

function CaseStudy() {
  const { projectId } = Route.useParams();
  const project = getProject(projectId);
  if (!project) throw notFound();

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/portfolio"
            className="text-[0.75rem] tracking-[0.16em] text-muted-foreground uppercase hover:text-accent"
          >
            ← Back to portfolio
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div
                className={
                  project.coverImage
                    ? "book-cover-square"
                    : "flex aspect-square items-center justify-center border border-border bg-secondary/60"
                }
              >
                {project.coverImage ? (
                  <img
                    src={project.coverImage}
                    alt={`Book cover for ${project.title}`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="m-6 flex h-4/5 w-3/4 items-center justify-center border border-primary-foreground/40 bg-primary p-6 text-center font-display text-3xl text-primary-foreground"
                  >
                    {project.confidential ? "Confidential Project" : project.title}
                  </div>
                )}
              </div>
            </div>

            <div>
              <p className="eyebrow">{project.category}</p>
              <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                {project.confidential ? "Confidential Project" : project.title}
              </h1>
              {project.subtitle ? (
                <p className="mt-3 font-display text-xl text-muted-foreground italic">
                  {project.subtitle}
                </p>
              ) : null}
              <dl className="mt-6 grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                    Genre
                  </dt>
                  <dd className="mt-1">{project.genre ?? project.category}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                    Service
                  </dt>
                  <dd className="mt-1">{project.service}</dd>
                </div>
                {project.wordCount ? (<div>
                  <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                    Length
                  </dt>
                  <dd className="mt-1">{project.wordCount}</dd>
                </div>) : null}

                {project.status ? (
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                      Status
                    </dt>
                    <dd className="mt-1">{project.status}</dd>
                  </div>
                ) : null}
              </dl>

              <p className="mt-5 text-sm italic text-muted-foreground">Concept cover created for this portfolio.</p>
              <Row label="About the book" value={project.overview} />
              <Row label="Client's objective" value={project.objective} />
              <Row label="Scope of work" value={project.scope} />
              <Row label="My contribution" value={project.contribution} />
              <Row label="Approach and writing process" value={project.approach} />
              <Row label="Final deliverables" value={project.deliverables} />
              {project.outcome ? (
                <Row label="After the project" value={project.outcome} />
              ) : project.result ? <Row label="Result" value={project.result} /> : null}

              {project.testimonial ? (
                <figure className="mt-8 border-l-2 border-accent pl-6">
                  <blockquote className="font-display text-xl leading-snug">
                    “{project.testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    — {project.testimonial.author}
                  </figcaption>
                </figure>
              ) : null}

              <div className="mt-10 border-t border-border pt-6"><h2 className="font-display text-2xl">Want to read a few pages?</h2><p className="my-3">We share excerpts only with written permission. If this manuscript is private, ask about other samples in the same genre.</p>
<a className="underline" href={'/contact?service=sample&book='+project.id}>Request a writing sample →</a></div>
              <Link
                to="/contact"
                className="mt-10 inline-block rounded-sm bg-primary px-8 py-4 text-[0.78rem] font-medium tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-accent"
              >
                Start a Similar Project
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

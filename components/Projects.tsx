import Section from "./Section";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <p className="rounded-md border border-dashed border-line p-8 text-muted">
          Projects are being added. Check back soon, or see my GitHub profile for current work.
        </p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex flex-col overflow-hidden rounded-md border border-line bg-surface"
            >
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                  className="aspect-video w-full border-b border-line object-cover"
                />
              ) : (
                <div className="aspect-video w-full border-b border-line bg-ink" aria-hidden />
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-semibold text-text">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-line px-2 py-0.5 text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {(p.github || p.live) && (
                  <div className="mt-5 flex gap-5 text-sm">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent hover:underline"
                      >
                        View code
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent hover:underline"
                      >
                        Live site
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}

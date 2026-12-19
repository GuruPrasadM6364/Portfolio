"use client";

import { useRef } from "react";
import Section from "./Section";
import { projects } from "@/data/site";

export default function Projects() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    const slider = sliderRef.current;

    if (!slider) return;

    const distance = slider.clientWidth * 0.85;
    slider.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <p className="rounded-md border border-dashed border-line p-8 text-muted">
          Projects are being added. Check back soon, or see my GitHub profile for current work.
        </p>
      ) : (
        <div>
          {projects.length > 1 && (
            <div className="mb-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => slide("left")}
                aria-label="Show previous project"
                className="rounded-md border border-line px-4 py-2 text-lg text-text transition-colors hover:border-accent hover:text-accent"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={() => slide("right")}
                aria-label="Show next project"
                className="rounded-md border border-line px-4 py-2 text-lg text-text transition-colors hover:border-accent hover:text-accent"
              >
                &rarr;
              </button>
            </div>
          )}
          <div
            ref={sliderRef}
            role="region"
            aria-label="Projects"
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {projects.map((p) => (
              <article
                key={p.title}
                className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-line bg-surface md:w-[48%]"
              >
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt={`Thumbnail of ${p.title}`}
                    className="aspect-video w-full border-b border-line object-cover"
                  />
                ) : (
                  <div className="aspect-video w-full border-b border-line bg-ink" aria-hidden />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-semibold text-text">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                  {p.tech && p.tech.length > 0 && (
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
                  )}
                  {(p.github || p.live) && (
                    <div className="mt-5 flex gap-5 text-sm">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent hover:underline"
                        >
                          GitHub
                        </a>
                      )}
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent hover:underline"
                        >
                          Live demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}

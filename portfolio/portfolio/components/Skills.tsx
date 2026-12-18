import Section from "./Section";
import { coreSkills, certificates } from "@/data/site";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2">
        {coreSkills.map((g) => (
          <div key={g.group}>
            <h3 className="text-sm text-muted">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-text"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-16 font-serif text-xl font-semibold text-text">Certificates</h3>
      {certificates.length === 0 ? (
        <p className="mt-5 rounded-md border border-dashed border-line p-8 text-muted">
          Certificates are being added.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c) => (
            <figure
              key={c.title}
              className="overflow-hidden rounded-md border border-line bg-surface"
            >
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  className="aspect-[4/3] w-full border-b border-line object-cover"
                />
              )}
              <figcaption className="p-4">
                <p className="text-sm font-medium text-text">{c.title}</p>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm text-accent hover:underline"
                  >
                    Verify certificate
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </Section>
  );
}

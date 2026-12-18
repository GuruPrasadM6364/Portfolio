import Section from "./Section";
import { about } from "@/data/site";

export default function About() {
  const { education } = about;
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-5 md:col-span-3">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="max-w-prose leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>

        <div className="md:col-span-2">
          <h3 className="font-serif text-xl font-semibold text-text">Education</h3>
          <div className="mt-4 border-l-2 border-line pl-5">
            <p className="font-medium text-text">{education.institution}</p>
            <p className="mt-1 text-sm text-muted">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">Graduating {education.graduation}</p>
            <p className="mt-1 text-sm text-muted">
              CGPA {education.cgpa} ({education.cgpaNote})
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

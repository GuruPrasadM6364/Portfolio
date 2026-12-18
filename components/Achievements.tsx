import Section from "./Section";
import { achievements } from "@/data/site";

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ol className="space-y-8 border-l-2 border-line pl-6">
        {achievements.map((a) => (
          <li key={a.title}>
            <p className="font-medium text-text">{a.title}</p>
            {a.year && <p className="mt-1 text-sm text-muted">{a.year}</p>}
            {a.detail && (
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{a.detail}</p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

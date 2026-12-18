import Section from "./Section";
import { site } from "@/data/site";

export default function Contact() {
  const items = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: site.linkedin, href: site.linkedin },
    { label: "GitHub", value: site.github, href: site.github },
  ].filter((i) => i.value);

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-prose leading-relaxed text-muted">
        I am open to AI Engineer roles and related opportunities. You are welcome to reach out.
      </p>
      {items.length === 0 ? (
        <p className="mt-6 text-muted">Contact details will be added soon.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {items.map((i) => (
            <li key={i.label} className="flex gap-4 text-sm">
              <span className="w-20 text-muted">{i.label}</span>
              <a
                href={i.href}
                target={i.label === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                className="break-all text-accent hover:underline"
              >
                {i.value.replace(/^https?:\/\//, "")}
              </a>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted">
        &copy; {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  );
}

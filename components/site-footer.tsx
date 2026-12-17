import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { activeSocials } from "@/content/socials";
import type { Dictionary } from "@/dictionaries";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="sheet mt-24 border-t border-line md:mt-36">
      <div className="cells grid-cols-2 md:grid-cols-[1fr_auto_auto]">
        <p className="label pad col-span-2 text-fg-2 md:col-span-1">
          © {year} {site.name}
        </p>
        <ul className="label pad flex gap-5">
          {activeSocials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                className="text-fg-2 transition-colors duration-150 hover:text-fg"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="text-fg-2 transition-colors duration-150 hover:text-fg">
              {dict.contact.email}
            </a>
          </li>
        </ul>
        <a
          href="#top"
          className="group label pad flex items-center justify-end gap-2 text-fg-2 transition-colors duration-150 hover:bg-bg-2 hover:text-fg"
        >
          {dict.footer.top}
          <ArrowUp
            aria-hidden
            strokeWidth={1.5}
            className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </a>
      </div>
    </footer>
  );
}

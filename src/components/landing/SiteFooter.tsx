import { Link } from "@tanstack/react-router";

import wordmark from "@/assets/array-logo-wordmark.png.asset.json";
import type { SiteContent } from "@/content";
import { getWhatsappUrl } from "@/lib/site";

/** Props for the site footer component. */
export interface SiteFooterProps {
  content: SiteContent;
}

/** Minimal footer with wordmark, tagline, section links, WhatsApp link, language toggle, and copyright. */
export function SiteFooter({ content }: SiteFooterProps) {
  const { footer, header, locale } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl border-t border-border px-6 py-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <img src={wordmark.url} alt="ARRAY" loading="lazy" className="h-3.5 w-auto opacity-90" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {footer.tagline}
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/80">
          {header.nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>{footer.copyright(year)}</p>
        <div className="flex items-center gap-5">
          <a
            href={getWhatsappUrl(locale)}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-primary"
          >
            {footer.whatsappLabel}
          </a>
          <Link to={header.langSwitchHref} className="transition-colors hover:text-primary">
            {header.langSwitchLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}

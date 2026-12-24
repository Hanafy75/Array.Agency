import { Link } from "@tanstack/react-router";

import wordmarkUrl from "@/assets/brand/array-wordmark.png";
import type { SiteContent } from "@/content";
import { getWhatsappUrl, socialLinks, type SocialPlatform } from "@/lib/site";

/** Props for the site footer component. */
export interface SiteFooterProps {
  content: SiteContent;
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          className="size-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      );
  }
}

/** Minimal footer with wordmark, tagline, section links, social profiles, WhatsApp link, language toggle, and copyright. */
export function SiteFooter({ content }: SiteFooterProps) {
  const { footer, header, locale } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl border-t border-border px-6 py-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <img src={wordmarkUrl} alt="ARRAY" loading="lazy" className="h-3.5 w-auto opacity-90" />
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
        <div className="flex flex-wrap items-center gap-4">
          <ul className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="grid size-8 place-items-center rounded-full border border-border text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <SocialIcon platform={social.id} />
                </a>
              </li>
            ))}
          </ul>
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

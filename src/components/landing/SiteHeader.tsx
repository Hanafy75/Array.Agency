import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import wordmark from "@/assets/array-logo-wordmark.png.asset.json";
import markUrl from "@/assets/brand/array-mark.png";
import type { SiteContent } from "@/content";

import { StartButton } from "./StartButton";

/** Props for the site header inside the hero card. */
export interface SiteHeaderProps {
  content: SiteContent;
}

/** Top navigation bar with desktop pill links, language switch, CTA, and mobile drawer menu. */
export function SiteHeader({ content }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { header, locale } = content;
  const menuId = "mobile-site-menu";

  return (
    <header className="relative z-20 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label={header.homeAria}>
          <img src={markUrl} alt="" className="h-8 w-auto" />
          <img src={wordmark.url} alt="ARRAY" className="h-3.5 w-auto" />
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-background/40 p-1 text-xs backdrop-blur-md lg:flex">
          {header.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-foreground/80 transition-colors hover:bg-bone hover:text-bone-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={header.langSwitchHref}
            className="hidden rounded-full border border-border bg-background/40 px-3.5 py-2 text-xs font-medium text-foreground/85 backdrop-blur-md transition-colors hover:bg-bone hover:text-bone-foreground lg:inline-flex"
          >
            {header.langSwitchLabel}
          </Link>

          <div className="hidden sm:block">
            <StartButton locale={locale}>{header.cta}</StartButton>
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur-md transition-colors hover:bg-bone hover:text-bone-foreground lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            <span>{menuOpen ? header.closeMenuLabel : header.menuLabel}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id={menuId}
          className="mt-3 rounded-3xl border border-border bg-background/95 p-4 backdrop-blur-md lg:hidden"
        >
          <nav className="flex flex-col gap-1">
            {header.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm text-foreground/90 transition-colors hover:bg-card"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <Link
              to={header.langSwitchHref}
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground/90 transition-colors hover:bg-bone hover:text-bone-foreground"
            >
              {header.langSwitchLabel}
            </Link>
            <StartButton locale={locale}>{header.cta}</StartButton>
          </div>
        </div>
      )}
    </header>
  );
}

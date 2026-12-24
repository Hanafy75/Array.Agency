# ARRAY Agency Website

Landing page for **ARRAY**, a marketing agency offering strategy, creative, paid ads, media production, and digital solutions (websites, business systems, and automation). Available in English (`/`) and Arabic (`/ar`, RTL).

## Stack

- TanStack Start (React 19, SSR) + TanStack Router
- Vite 8 + Nitro
- Tailwind CSS v4
- TypeScript (strict)
- Vitest + Testing Library

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run build    # Build production bundle
npm run preview  # Preview production build
npm test         # Run unit tests
npm run lint     # Run ESLint
```

## Routes

- `/` — English (LTR)
- `/ar` — Arabic (RTL)

## Content and configuration

- Contact details (WhatsApp number and localized greeting): `src/lib/site.ts`
- Campaign results data and computed totals: `src/lib/results.ts`
- User-facing copy: `src/content/en.ts` and `src/content/ar.ts` (typed by `src/content/types.ts`)
- Original project brief: `docs/brief.md`

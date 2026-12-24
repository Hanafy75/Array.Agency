## Project rules

- Site URL, OpenGraph image URL, and contact details (WhatsApp number, greeting) live only in `src/lib/site.ts`; pages and SEO helpers import from there. Why: one place to change them.
- The site is dark-only: palette tokens sit in `:root` of `src/styles.css`, no `.dark` block. Why: the brand has a single look.
- All user-facing copy lives in `src/content/en.ts` and `src/content/ar.ts`. Components never hard-code copy.
- Use logical Tailwind utilities (`ps-/pe-/ms-/me-/start-/end-/text-start/text-end`), never `pl-/pr-/ml-/mr-/left-/right-/text-left/text-right`, so RTL works.
- Images live in `src/assets/` as real files.

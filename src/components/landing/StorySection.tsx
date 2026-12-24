import markUrl from "@/assets/brand/array-mark.png";
import type { SiteContent } from "@/content";

/** Props for the ARRAY brand story section. */
export interface StorySectionProps {
  content: SiteContent;
}

/** Brand story section explaining the ARRAY name through its mark and team role array. */
export function StorySection({ content }: StorySectionProps) {
  const { story } = content;

  return (
    <section
      id="story"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <p className="eyebrow text-primary">{story.eyebrow}</p>
      <h2 className="display mt-5 max-w-4xl text-4xl sm:text-6xl">
        {story.titleLine1}
        <br className="hidden sm:block" /> {story.titleLine2Prefix}
        <span className="text-primary">{story.titleHighlight}</span>
      </h2>

      <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex min-h-[380px] flex-col justify-between rounded-3xl bg-emerald-deep/50 p-6 sm:p-8">
          <p className="font-mono text-xs text-muted-foreground">{story.markLabel}</p>
          <img
            src={markUrl}
            alt={story.markAlt}
            loading="lazy"
            className="mx-auto my-10 h-40 w-auto sm:h-52"
          />
          <div>
            <p className="font-display text-2xl font-light">{story.markTitle}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {story.markText}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card/60 p-5 sm:p-8">
          <p className="font-mono text-xs text-muted-foreground">
            <span dir="ltr" className="inline-block">
              array = [
            </span>
          </p>
          <ol className="mt-2">
            {story.roles.map((item, index) => (
              <li
                key={item.role}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 border-b border-border py-4 sm:grid-cols-[3rem_11rem_minmax(0,1fr)]"
              >
                <span className="font-mono text-xs text-primary" dir="ltr">
                  [{index}]
                </span>
                <span className="font-display text-xl font-light sm:text-2xl">{item.role}</span>
                <span className="col-start-2 mt-1 text-sm text-muted-foreground sm:col-start-3 sm:mt-0">
                  {item.does}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3 font-mono text-xs text-muted-foreground">
            <span dir="ltr" className="inline-block">
              ]
            </span>
            <span className="inline-block text-ember rtl:rotate-180">→</span>
            <span className="font-display text-xl font-light text-foreground sm:text-2xl">
              {story.arrayClosing}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

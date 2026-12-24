import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clapperboard, Code } from "lucide-react";
import type { ReactNode } from "react";

import mark from "@/assets/array-mark.png.asset.json";
import wordmark from "@/assets/array-logo-wordmark.png.asset.json";
import { campaignResults, resultTotals } from "@/lib/results";
import { whatsappUrl } from "@/lib/site";

const title = "ARRAY | Marketing agency and growth partner";
const description =
  "ARRAY is a marketing agency. Strategy, creative and ads, with AI creatives and videos, media production and digital solutions from the same team.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const core = ["Strategy", "Creative", "Ads"];
const extras = ["Media", "Digital solutions"];

const roles = [
  { role: "Strategist", does: "Studies your market and writes the plan." },
  { role: "Designer", does: "Makes the creatives and content, by hand and with AI." },
  { role: "Media buyer", does: "Runs the ads and reads the numbers." },
  { role: "Director", does: "Shoots the videos and photos." },
  { role: "Editor", does: "Cuts and finishes what was shot." },
  { role: "Developer", does: "Builds websites and digital solutions." },
];

const addOns = [
  {
    tag: "04 · Media",
    icon: Clapperboard,
    tile: "bg-bone text-bone-foreground",
    title: "Media production.",
    text: "We shoot and edit the videos and photos your campaigns run on.",
    items: ["Video shoots", "Photo shoots", "Editing"],
  },
  {
    tag: "05 · Digital solutions",
    icon: Code,
    tile: "bg-primary text-primary-foreground",
    title: "Digital solutions.",
    text: "Websites and tools built around how your brand sells and works.",
    items: ["Websites", "Landing pages", "Business tools"],
  },
];

const steps = [
  { name: "Analyse", text: "We study your brand, your market and the people you want to reach." },
  { name: "Plan", text: "One strategy: what to say, where to say it and what to spend." },
  { name: "Create", text: "We make the creatives and content the plan calls for." },
  { name: "Launch", text: "The campaigns go live on the channels we chose together." },
  { name: "Improve", text: "We read the results and change what isn't working." },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid size-7 shrink-0 place-items-center rounded-full transition-transform group-hover:rotate-45 ${className}`}
    >
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
    </span>
  );
}

function StartButton({ tone = "ember", children }: { tone?: "ember" | "bone"; children: ReactNode }) {
  const tones = {
    ember: "bg-ember text-ember-foreground",
    bone: "bg-bone text-bone-foreground",
  };
  const arrows = {
    ember: "bg-bone text-ember",
    bone: "bg-ember text-ember-foreground",
  };
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-xs font-medium tracking-wide uppercase ${tones[tone]}`}
    >
      {children}
      <Arrow className={arrows[tone]} />
    </a>
  );
}

function Index() {
  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />

      {/* Hero */}
      <div className="relative mx-auto max-w-6xl px-3 pt-3 sm:px-6 sm:pt-6">
        <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-3xl bg-card shadow-(--shadow-soft) sm:min-h-[660px]">
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{ backgroundImage: "var(--pattern-grid)", backgroundSize: "56px 56px" }}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{ backgroundImage: "var(--gradient-glow)" }}
          />

          <header className="flex items-center justify-between gap-4 p-4 sm:p-6">
            <a href="#top" className="flex items-center gap-2.5" aria-label="ARRAY home">
              <img src={mark.url} alt="" className="h-8 w-auto" />
              <img src={wordmark.url} alt="ARRAY" className="h-3.5 w-auto" />
            </a>
            <nav className="hidden items-center gap-1 rounded-full border border-border bg-background/40 p-1 text-xs backdrop-blur-md md:flex">
              {[
                ["Results", "#results"],
                ["What we do", "#services"],
                ["How we work", "#process"],
                ["Why Array", "#story"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full px-4 py-1.5 text-foreground/80 transition-colors hover:bg-bone hover:text-bone-foreground"
                >
                  {label}
                </a>
              ))}
            </nav>
            <StartButton>Start a project</StartButton>
          </header>

          <div
            id="top"
            className="mt-auto grid gap-10 p-5 sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end"
          >
            <div>
              <p className="eyebrow text-primary">ARRAY · Marketing agency</p>
              <h1 className="display mt-5 text-[3.4rem] sm:text-7xl lg:text-[5.5rem]">
                Your growth
                <br />
                <em className="font-extralight text-primary">partner.</em>
              </h1>
              <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-foreground/80">
                We set the strategy, make the creative and run the ads that grow your brand. Media
                production and digital solutions come from the same team.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <StartButton tone="bone">Start a project</StartButton>
                <a
                  href="#services"
                  className="group inline-flex items-center gap-3 rounded-full border border-border bg-background/40 py-1.5 pr-1.5 pl-5 text-xs font-medium tracking-wide uppercase backdrop-blur-md"
                >
                  What we do
                  <Arrow className="bg-bone text-bone-foreground" />
                </a>
              </div>
            </div>

            <a
              href="#results"
              className="group block rounded-3xl bg-bone p-5 text-bone-foreground sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs opacity-60">From our campaigns</span>
                <Arrow className="bg-ember text-ember-foreground" />
              </div>
              <ul className="mt-4">
                {campaignResults.slice(0, 3).map((r) => (
                  <li
                    key={r.image}
                    className="flex items-baseline justify-between gap-4 border-t border-bone-foreground/15 py-3"
                  >
                    <span className="font-display text-3xl font-light">{r.count}</span>
                    <span className="text-right text-xs leading-snug opacity-70">
                      {r.unit}
                      <br />
                      {r.cost}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-bone-foreground/15 pt-3 text-xs opacity-70">
                See the Ads Manager screenshots
              </p>
            </a>
          </div>
        </section>
      </div>

      {/* Core + extras strip */}
      <ul className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-10 sm:justify-between">
        {core.map((d, i) => (
          <li key={d} className="eyebrow flex items-center gap-6 text-foreground">
            {i > 0 && <span aria-hidden className="hidden size-1 rounded-full bg-primary sm:block" />}
            {d}
          </li>
        ))}
        {extras.map((d) => (
          <li key={d} className="eyebrow flex items-center gap-6 text-muted-foreground">
            <span aria-hidden className="hidden size-1 rounded-full bg-border sm:block" />
            {d}
          </li>
        ))}
      </ul>

      {/* Results */}
      <section id="results" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-primary">Results</p>
            <h2 className="display mt-5 text-4xl sm:text-6xl">
              Ads Manager screenshots.
              <br />
              Not <span className="text-ember">projections.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Ten campaigns we ran for our clients, shown the way Meta reports them.
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-y-8 border-y border-border py-8 md:grid-cols-4">
          {resultTotals.map((t, i) => (
            <div key={t.label} className="flex flex-col-reverse gap-1 pr-4">
              <dt className="text-sm text-muted-foreground">{t.label}</dt>
              <dd
                className={`font-display text-4xl font-light sm:text-5xl ${i === 2 ? "text-primary" : ""}`}
              >
                {t.value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {campaignResults.map((r) => (
            <li
              key={r.image}
              className="mb-4 break-inside-avoid rounded-3xl border border-border bg-card p-4"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-muted-foreground">Meta campaign</span>
                <span className="text-primary">{r.goal}</span>
              </div>
              <p className="mt-5 font-display text-4xl font-light">{r.count}</p>
              <p className="mt-1 text-sm text-foreground/80">{r.unit}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {r.cost} · {r.spent} · {r.reach}
              </p>
              <img
                src={r.image}
                alt={`Ads Manager screenshot: ${r.count} ${r.unit}, ${r.cost}`}
                width={r.width}
                height={r.height}
                loading="lazy"
                className="mt-4 h-auto w-full rounded-2xl"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* What we do */}
      <section id="services" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-40 inset-y-0"
          style={{ backgroundImage: "var(--gradient-ember)" }}
        />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-primary">What we do</p>
            <h2 className="display mt-5 text-4xl sm:text-6xl">
              Marketing
              <br />
              comes <span className="text-primary">first.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Three things we do for every brand we work with. They are the reason people hire us.
          </p>
        </div>

        <div className="relative mt-12 grid gap-4 md:grid-cols-3">
          <article className="flex min-h-[300px] flex-col justify-between rounded-3xl bg-bone p-6 text-bone-foreground md:p-8">
            <span className="font-mono text-xs opacity-60">01 · Strategy</span>
            <div>
              <h3 className="font-display text-3xl font-light">A plan before anything else.</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-75">
                We look at your brand, your market and your competitors, then agree with you on
                what to do and what it should achieve.
              </p>
            </div>
          </article>

          <article className="flex min-h-[300px] flex-col justify-between rounded-3xl border border-border bg-card p-6 md:p-8">
            <span className="font-mono text-xs text-primary">02 · Creative</span>
            <div>
              <h3 className="font-display text-3xl font-light">Content made for your customers.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Designs, copy, AI creatives and AI videos, made for the places your customers
                already spend their time.
              </p>
            </div>
          </article>

          <article className="flex min-h-[300px] flex-col justify-between rounded-3xl bg-ember p-6 text-ember-foreground md:p-8">
            <span className="font-mono text-xs opacity-80">03 · Ads</span>
            <div>
              <h3 className="font-display text-3xl font-light">Ads we keep adjusting.</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-90">
                We launch the campaigns, watch what they bring in and move the budget to what
                works.
              </p>
            </div>
          </article>
        </div>

        <div className="relative mt-16 max-w-xl">
          <p className="eyebrow text-primary">Also from our team</p>
          <p className="mt-4 font-display text-2xl font-light sm:text-3xl">
            Media and digital solutions, made by the people who run your marketing.
          </p>
        </div>

        <div className="relative mt-8 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
          {addOns.map((a) => (
            <article key={a.tag} className="flex flex-col bg-background p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${a.tile}`}>
                  <a.icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs text-primary">{a.tag}</span>
              </div>
              <h3 className="mt-10 font-display text-3xl font-light">{a.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {a.text}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {a.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-1 text-xs text-foreground/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section id="process" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-primary">How we work</p>
            <h2 className="display mt-5 text-4xl sm:text-6xl">
              Five steps,
              <br />
              in <span className="text-ember">this order.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            We don't make content before there is a plan, and we don't spend on ads before the
            content is right.
          </p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.name} className="bg-background p-6 sm:p-8">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <h3 className="mt-8 font-display text-3xl font-light">{s.name}</h3>
              <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </li>
          ))}
          <li className="bg-card p-6 sm:p-8">
            <span className="font-mono text-xs text-ember">Alongside</span>
            <h3 className="mt-8 font-display text-3xl font-light">Shoot and build</h3>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              Shoots, edits and digital solutions are made in step with the plan.
            </p>
          </li>
        </ol>
      </section>

      {/* Story */}
      <section id="story" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <p className="eyebrow text-primary">Why “Array”</p>
        <h2 className="display mt-5 max-w-4xl text-4xl sm:text-6xl">
          An array is many parts
          <br className="hidden sm:block" /> that make <span className="text-primary">one thing.</span>
        </h2>

        <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex min-h-[380px] flex-col justify-between rounded-3xl bg-emerald-deep/50 p-6 sm:p-8">
            <p className="font-mono text-xs text-muted-foreground">Our mark</p>
            <img
              src={mark.url}
              alt="The ARRAY mark: a letter A made of two strokes"
              loading="lazy"
              className="mx-auto my-10 h-40 w-auto sm:h-52"
            />
            <div>
              <p className="font-display text-2xl font-light">Two strokes, one letter.</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Each of us has a different job. All of us work on the same brand: yours.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card/60 p-5 sm:p-8">
            <p className="font-mono text-xs text-muted-foreground">array = [</p>
            <ol className="mt-2">
              {roles.map((r, i) => (
                <li
                  key={r.role}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 border-b border-border py-4 sm:grid-cols-[3rem_11rem_minmax(0,1fr)]"
                >
                  <span className="font-mono text-xs text-primary">[{i}]</span>
                  <span className="font-display text-xl font-light sm:text-2xl">{r.role}</span>
                  <span className="col-start-2 mt-1 text-sm text-muted-foreground sm:col-start-3 sm:mt-0">
                    {r.does}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-3 font-mono text-xs text-muted-foreground">
              ] <span className="text-ember">→</span>
              <span className="font-display text-xl font-light text-foreground sm:text-2xl">
                one team on your brand.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative mx-auto max-w-6xl px-3 py-16 sm:px-6 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-deep/50 px-6 py-16 text-center sm:py-24">
          <img src={mark.url} alt="" loading="lazy" className="mx-auto h-14 w-auto" />
          <h2 className="display mx-auto mt-8 max-w-3xl text-4xl sm:text-6xl">
            Tell us where
            <br />
            your brand <em className="font-extralight">is today.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-foreground/75">
            Send us a message with what you sell and what you want to reach. We'll reply with how
            we would start.
          </p>
          <div className="mt-8 flex justify-center">
            <StartButton tone="bone">Message us on WhatsApp</StartButton>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 pb-10 sm:flex-row">
        <img src={wordmark.url} alt="ARRAY" loading="lazy" className="h-3 w-auto opacity-80" />
        <p className="eyebrow text-muted-foreground">Strategy · Creative · Ads</p>
      </footer>
    </div>
  );
}

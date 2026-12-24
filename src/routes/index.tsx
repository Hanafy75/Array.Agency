import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import lens from "@/assets/cinema-lens.jpg.asset.json";
import mark from "@/assets/array-logo-mark.png.asset.json";
import wordmark from "@/assets/array-logo-wordmark.png.asset.json";
import desk from "@/assets/studio-desk.jpg.asset.json";
import teamLoop from "@/assets/team-table-loop.mp4.asset.json";
import team from "@/assets/team-table.jpg.asset.json";
import { whatsappUrl } from "@/lib/site";

const title = "ARRAY — One team for media, marketing & development";
const description =
  "ARRAY plans, films, designs, advertises and builds for your brand — every role under one roof, shaping one result.";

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

const disciplines = ["Strategy", "Film", "Content", "Ads", "Web", "Automation"];

const roles = [
  { role: "Strategist", does: "Studies your market and sets the plan." },
  { role: "Director", does: "Shoots the films, reels and photos." },
  { role: "Editor", does: "Cuts, colours and finishes every frame." },
  { role: "Designer", does: "Shapes the identity, creatives and content." },
  { role: "Media buyer", does: "Runs the ads and reads the numbers." },
  { role: "Developer", does: "Builds the websites, systems and automation." },
];

const steps = [
  { name: "Analyse", text: "We study your brand, your market and your audience." },
  { name: "Plan", text: "One clear strategy and creative direction." },
  { name: "Shoot", text: "Video and photo production, then the edit." },
  { name: "Create", text: "Creatives and content made for each channel." },
  { name: "Launch", text: "Ad campaigns run, measured and improved." },
  { name: "Build", text: "Websites, systems and automation behind it all." },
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
        <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-3xl bg-card shadow-(--shadow-soft) sm:min-h-[680px]">
          <img
            src={team.url}
            alt="The ARRAY team working around one table: filming, sketching, planning and coding"
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover object-[72%_center]"
          />
          <video
            src={teamLoop.url}
            poster={team.url}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            className="absolute inset-0 -z-10 size-full object-cover object-[72%_center] motion-reduce:hidden"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/60 to-background/10 md:bg-linear-to-r md:from-background/90 md:via-background/40 md:to-transparent" />

          <header className="flex items-center justify-between gap-4 p-4 sm:p-6">
            <a href="#top" className="flex items-center gap-2.5" aria-label="ARRAY home">
              <img src={mark.url} alt="" className="h-8 w-auto" />
              <img src={wordmark.url} alt="ARRAY" className="h-3.5 w-auto" />
            </a>
            <nav className="hidden items-center gap-1 rounded-full border border-border bg-background/40 p-1 text-xs backdrop-blur-md md:flex">
              {[
                ["Story", "#story"],
                ["Process", "#process"],
                ["Services", "#services"],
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

          <div id="top" className="mt-auto p-5 sm:p-10">
            <p className="eyebrow text-primary">
              [ {disciplines.length} roles ] <span className="text-foreground/60">→ one team</span>
            </p>
            <h1 className="display mt-5 text-[3.4rem] sm:text-7xl lg:text-[5.5rem]">
              Many roles.
              <br />
              One <em className="font-extralight">Array.</em>
            </h1>
            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-sm text-[0.95rem] leading-relaxed text-foreground/80">
                Strategy, film, content, ads, websites and automation — made by one team at one
                table, so your brand moves as one.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <StartButton tone="bone">Start a project</StartButton>
                <a
                  href="#story"
                  className="group inline-flex items-center gap-3 rounded-full border border-border bg-background/40 py-1.5 pr-1.5 pl-5 text-xs font-medium tracking-wide uppercase backdrop-blur-md"
                >
                  Our story
                  <Arrow className="bg-bone text-bone-foreground" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Disciplines strip */}
      <ul className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-10 sm:justify-between">
        {disciplines.map((d, i) => (
          <li key={d} className="eyebrow flex items-center gap-6 text-muted-foreground">
            {i > 0 && <span aria-hidden className="hidden size-1 rounded-full bg-primary sm:block" />}
            {d}
          </li>
        ))}
      </ul>

      {/* Story */}
      <section id="story" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <p className="eyebrow text-primary">Why “Array”</p>
        <h2 className="display mt-5 max-w-4xl text-4xl sm:text-6xl">
          An array is many parts
          <br className="hidden sm:block" /> that make <span className="text-primary">one thing.</span>
        </h2>

        <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl bg-card">
            <img
              src={desk.url}
              alt="A desk with a laptop, phone and sketchbook of website wireframes"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-6 pt-20">
              <p className="max-w-xs text-sm leading-relaxed text-foreground/85">
                Most brands hire a different agency for each job. We put every job at the same
                table.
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
                one brand, your brand.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-primary">The full journey</p>
            <h2 className="display mt-5 text-4xl sm:text-6xl">
              From first idea
              <br />
              to <span className="text-ember">real growth.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Each step is handled by the person whose job it is — and they all sit together, so
            nothing gets lost in between.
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
        </ol>
      </section>

      {/* Services */}
      <section id="services" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-40 inset-y-0"
          style={{ backgroundImage: "var(--gradient-ember)" }}
        />
        <div className="relative md:text-right">
          <p className="eyebrow text-primary">What we do</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            Everything your
            <br />
            brand needs.
          </h2>
        </div>

        <div className="relative mt-12 grid gap-4 md:grid-cols-6">
          <article className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-card p-6 md:col-span-3 md:row-span-2 md:min-h-[520px] md:p-8">
            <img
              src={lens.url}
              alt="Close-up of a cinema camera lens on set"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
            <div className="relative">
              <h3 className="display text-3xl sm:text-4xl">Media production</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/80">
                Video shoots, photography and editing that tell your story properly.
              </p>
            </div>
          </article>

          <article className="flex min-h-[250px] flex-col justify-between rounded-3xl bg-bone p-6 text-bone-foreground md:col-span-3 md:p-8">
            <span className="font-mono text-xs opacity-60">Strategy &amp; planning</span>
            <div>
              <h3 className="font-display text-3xl font-light">We start by understanding.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed opacity-75">
                Brand analysis, market research and a plan everyone on the team works from.
              </p>
            </div>
          </article>

          <article className="flex min-h-[250px] flex-col justify-between rounded-3xl bg-ember p-6 text-ember-foreground md:col-span-3 md:p-8">
            <span className="font-mono text-xs opacity-80">Ads &amp; marketing</span>
            <div>
              <h3 className="font-display text-3xl font-light">Campaigns that pay back.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed opacity-90">
                Paid ads planned, launched and tuned by the people who made the content.
              </p>
            </div>
          </article>

          <article className="flex min-h-[250px] flex-col justify-between rounded-3xl border border-border bg-card p-6 md:col-span-3 md:p-8">
            <span className="font-mono text-xs text-primary">Creative &amp; content</span>
            <div>
              <h3 className="font-display text-3xl font-light">A brand people remember.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Identity, creatives and day-to-day content with one consistent voice.
              </p>
            </div>
          </article>

          <article className="flex min-h-[250px] flex-col justify-between rounded-3xl border border-border bg-emerald-deep/40 p-6 md:col-span-3 md:p-8">
            <span className="font-mono text-xs text-primary">Digital solutions</span>
            <div>
              <h3 className="font-display text-3xl font-light">The tech behind the growth.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/75">
                Websites, custom systems and automation that keep everything running.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* One-line summary */}
      <section className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <dl className="grid grid-cols-2 gap-y-8 border-y border-border py-10 md:grid-cols-4">
          {[
            ["6", "Disciplines"],
            ["1", "Team"],
            ["1", "Point of contact"],
            ["0", "Handoffs between agencies"],
          ].map(([n, label], i) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className={`font-display text-5xl font-light ${i === 3 ? "text-primary" : ""}`}>
                {n}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Closing */}
      <section className="relative mx-auto max-w-6xl px-3 py-16 sm:px-6 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-deep/50 px-6 py-16 text-center sm:py-24">
          <img src={mark.url} alt="" loading="lazy" className="mx-auto h-14 w-auto" />
          <h2 className="display mx-auto mt-8 max-w-3xl text-4xl sm:text-6xl">
            Let’s build, create
            <br />
            and grow <em className="font-extralight">together.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-foreground/75">
            Tell us where your brand is today. The whole team will take it from there.
          </p>
          <div className="mt-8 flex justify-center">
            <StartButton tone="bone">Message us on WhatsApp</StartButton>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 pb-10 sm:flex-row">
        <img src={wordmark.url} alt="ARRAY" loading="lazy" className="h-3 w-auto opacity-80" />
        <p className="eyebrow text-muted-foreground">Media · Marketing · Development</p>
      </footer>
    </div>
  );
}

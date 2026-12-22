import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  initiativeHubs,
  navItems,
  storiesFor,
  storyHref,
} from "@/data/editorial";
import type { InitiativeId, Story } from "@/data/editorial";
import { StoryCard } from "./StoryCard";
import { StoryCover, StoryCredits } from "./StoryBits";

const toneMap = {
  paper: { bg: "bg-paper text-ink", dark: false },
  maroon: { bg: "bg-maroon-deep text-white", dark: true },
  paper2: { bg: "bg-paper-2 text-ink", dark: false },
  dark: { bg: "bg-[#121216] text-white", dark: true },
} as const;

export function InitiativeHero({ id }: { id: InitiativeId }) {
  const hub = initiativeHubs[id];
  const style = toneMap[hub.tone];

  return (
    <header
      className={`relative isolate overflow-hidden pb-[clamp(48px,5vw,72px)] pt-[clamp(108px,10vw,146px)] ${style.bg}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 top-10 -z-10 hidden select-none text-[clamp(180px,24vw,360px)] font-black leading-none tracking-[-0.06em] lg:block ${
          style.dark ? "text-white/[0.045]" : "text-maroon/[0.05]"
        }`}
      >
        {hub.index}
      </div>

      <div className="shell">
        <Link
          href="/stories"
          className={`inline-flex items-center gap-2 text-[13px] font-medium transition-colors ${
            style.dark ? "text-white/70 hover:text-gold" : "text-slate-ink hover:text-maroon"
          }`}
        >
          <ArrowLeft className="size-3.5" /> Discover
        </Link>

        <div className="mt-7 grid items-end gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(44px,6.4vw,96px)] font-black leading-[0.9] tracking-[-0.05em]">
              {hub.name}
            </h1>
            <p
              className={`mt-4 max-w-[24ch] text-[clamp(20px,2vw,28px)] font-light leading-[1.3] ${
                style.dark ? "text-white/85" : "text-ink/85"
              }`}
            >
              {hub.character}
            </p>
          </div>
          <div className="lg:col-span-5">
            <p
              className={`max-w-[22ch] text-[clamp(20px,1.8vw,26px)] font-medium leading-[1.25] tracking-[-0.015em] ${
                style.dark ? "text-gold" : "text-maroon"
              }`}
            >
              {hub.heading}
            </p>
            <p
              className={`mt-4 max-w-[48ch] text-[16.5px] leading-[1.7] ${
                style.dark ? "text-white/75" : "text-slate-ink"
              }`}
            >
              {hub.intro}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

function LeadStory({ story, cta = "Read the story" }: { story: Story; cta?: string }) {
  return (
    <article className="group">
      <Link
        href={storyHref(story)}
        aria-hidden="true"
        tabIndex={-1}
        className="block overflow-hidden rounded-[clamp(22px,2.6vw,34px)]"
      >
        <StoryCover
          visual={story.visual}
          className="aspect-[16/10] w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </Link>
      <h2 className="mt-5 max-w-[24ch] text-[clamp(27px,3vw,44px)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
        <Link href={storyHref(story)} className="transition-colors hover:text-maroon">
          {story.title}
        </Link>
      </h2>
      <p className="mt-3 max-w-[60ch] text-[16px] leading-[1.7] text-slate-ink">{story.excerpt}</p>
      <StoryCredits story={story} className="mt-4">
        <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
          {story.format}
        </span>
      </StoryCredits>
      <Link
        href={storyHref(story)}
        className="group/link mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-5 text-[14px] font-semibold text-white transition-colors hover:bg-maroon-deep"
      >
        {cta}
        <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
      </Link>
    </article>
  );
}

export function HubFooterLinks({ current }: { current?: InitiativeId }) {
  const others = navItems.filter((item) => item.href !== `/${current}`);

  return (
    <section aria-label="More from Explore Calvin" className="border-t border-line bg-paper py-10">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <p className="text-[14px] text-slate-ink">Keep exploring</p>
        <nav aria-label="Other Explore Calvin sections">
          <ul className="flex flex-wrap gap-2">
            {others.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/12 bg-white/60 px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function InitiativeHub({ id }: { id: InitiativeId }) {
  const hub = initiativeHubs[id];
  const items = storiesFor(id);
  const [lead, ...rest] = items;

  return (
    <>
      <InitiativeHero id={id} />

      <section className="shell py-[clamp(56px,7vw,104px)]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <h2 className="text-[clamp(26px,2.7vw,38px)] font-bold leading-tight tracking-[-0.03em] text-ink">
            From {hub.name}
          </h2>
          <p className="text-[13px] text-slate-ink">
            {items.length} illustrative {items.length === 1 ? "story" : "stories"}
          </p>
        </div>

        {lead ? (
          <div className="mt-10 grid items-start gap-x-12 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <LeadStory
                story={lead}
                cta={id === "challenge-accepted" ? "Open the challenge" : "Read the story"}
              />
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5">
              {hub.note ? (
                <div className="rounded-[24px] bg-paper-2 p-5 sm:p-6">
                  <p className="text-[14.5px] leading-[1.7] text-slate-ink">
                    <span className="font-semibold text-ink">About this sample.</span> {hub.note}
                  </p>
                </div>
              ) : null}

              {rest.map((story) => (
                <div key={story.slug} className="border-t border-line pt-6">
                  <StoryCard story={story} variant="text" />
                </div>
              ))}

              <div className="rounded-[24px] border border-line bg-white/60 p-5 sm:p-6">
                <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                  {hub.linksTitle}
                </h3>
                <ul className="mt-3">
                  {hub.links.map((link) => (
                    <li key={link.href} className="border-t border-line first:border-t-0">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group -mx-3 flex items-start justify-between gap-4 rounded-2xl px-3 py-3.5 transition-colors hover:bg-paper"
                      >
                        <span>
                          <span className="block text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-maroon">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block text-[13.5px] leading-snug text-slate-ink">
                            {link.note}
                          </span>
                        </span>
                        <ArrowUpRight className="mt-1 size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[12.5px] leading-relaxed text-slate-ink">
                More stories will appear here as the editorial plan grows. This page is part of the
                Explore Calvin design mockup.
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-10 text-[16px] text-slate-ink">No stories yet. Check back soon.</p>
        )}
      </section>

      <HubFooterLinks current={id} />
    </>
  );
}

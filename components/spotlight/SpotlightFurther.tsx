import Link from "next/link";
import {
  initiativeById,
  otherSpotlights,
  readingLabel,
  storyHref,
  type Spotlight,
} from "@/data/editorial";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { SpotlightThumb } from "./SpotlightBits";
import { SpotlightArchiveGrid } from "./SpotlightArchive";

/* Explore Further: related threads, more Journal stories and real CIT pages. */
export function SpotlightFurther({ spotlight }: { spotlight: Spotlight }) {
  return (
    <section
      id="further"
      aria-labelledby="spotlight-further-title"
      className="scroll-mt-24 bg-paper py-[clamp(56px,6vw,96px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-line pt-8">
          <h2
            id="spotlight-further-title"
            className="max-w-[14ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Explore further
          </h2>
          <p className="max-w-[46ch] text-[15px] leading-[1.7] text-slate-ink">
            Threads worth following, more from Explore Journal and real pages on calvin.ac.id.
          </p>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              Threads worth following
            </h3>
            <ul className="mt-4 border-t border-ink/10">
              {spotlight.threads.map((thread) => (
                <li key={thread.label} className="border-b border-ink/10 py-3.5">
                  <span className="block text-[18px] font-bold leading-snug tracking-[-0.015em] text-ink">
                    {thread.label}
                  </span>
                  <span className="mt-1 block max-w-[46ch] text-[14.5px] leading-[1.65] text-slate-ink">
                    {thread.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              More from Explore Journal
            </h3>
            <ul className="mt-4 border-t border-ink/10">
              {spotlight.furtherStories.map((story) => (
                <li key={story.slug} className="border-b border-ink/10">
                  <Link href={storyHref(story)} className="group flex items-center gap-4 py-3.5">
                    <SpotlightThumb visual={story.visual} className="h-14 w-[74px]" />
                    <span className="min-w-0">
                      <span className="block text-[16.5px] font-bold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-maroon">
                        {story.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] text-slate-ink">
                        {initiativeById(story.initiative).name} · {readingLabel(story.readingMinutes)}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/journal"
              className="group mt-5 inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
            >
              Browse the Explore Journal
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              On calvin.ac.id
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-ink">
              Real CIT pages, opened in a new tab.
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {spotlight.furtherLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-[20px] border border-ink/10 bg-white/60 p-4 transition-colors hover:border-maroon"
                  >
                    <span className="min-w-0">
                      <span className="block text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-maroon">
                        {link.label}
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-snug text-slate-ink">
                        {link.note}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Previous Spotlights: the archive presentation shown on every Spotlight page. */
export function SpotlightPrevious({ spotlight }: { spotlight: Spotlight }) {
  const items = otherSpotlights(spotlight.slug);
  const title = spotlight.active ? "Previous spotlights" : "More spotlights";

  return (
    <section
      aria-labelledby="spotlight-previous-title"
      className="bg-paper-2 py-[clamp(56px,6vw,96px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-ink/10 pt-8">
          <h2
            id="spotlight-previous-title"
            className="text-[clamp(34px,4.2vw,60px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
          >
            {title}
          </h2>
          <Link
            href="/journal/spotlight"
            className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
          >
            All spotlights
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="mt-9">
          <SpotlightArchiveGrid items={items} />
        </div>
        <p className="mt-8 text-[13px] leading-relaxed text-slate-ink">
          Four editorial formats, one system: Topic of the Week, Editor&apos;s Pick, Deep Dive and
          Special Feature all use the same layout and archive. Every Spotlight is an illustrative
          sample for this mockup.{" "}
          <Link
            href="/journal"
            className="font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-maroon"
          >
            Browse the Explore Journal
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

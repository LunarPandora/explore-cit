import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  readingLabel,
  storyHref,
  wonderJarSeries,
  wonderJarStories,
} from "@/data/editorial";
import { VerdictPill } from "@/components/editorial/StoryBits";

export function JournalSeries() {
  const full = wonderJarStories.filter((story) => !story.preview).length;
  const previews = wonderJarStories.length - full;

  return (
    <section
      id="series"
      aria-labelledby="journal-series-title"
      className="scroll-mt-24 bg-paper-2 py-[clamp(64px,7vw,108px)]"
    >
      <div className="shell">
        <div className="grid items-start gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="journal-series-title"
              className="text-[clamp(36px,4.6vw,68px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
            >
              Wonder Jar — <span className="text-maroon">Myth or Not</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16.5px] leading-[1.7] text-slate-ink">
              {wonderJarSeries.intro}
            </p>
            <p className="mt-5 text-[13px] text-slate-ink">
              Wonder Space · Series 01 · {wonderJarStories.length} stories: {full} full articles and{" "}
              {previews} previews
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={wonderJarSeries.path}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-maroon px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
              >
                Browse the complete series
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/wonder-space"
                className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
              >
                More from Wonder Space
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-ink/15">
              {wonderJarStories.map((story) => (
                <li key={story.slug} className="border-b border-ink/15">
                  <Link
                    href={storyHref(story)}
                    className="group flex flex-col gap-2 rounded-[16px] px-1 py-4 transition-colors hover:bg-white/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3"
                  >
                    <span className="flex min-w-0 items-start gap-4">
                      <span className="w-10 shrink-0 text-[clamp(22px,2vw,30px)] font-black leading-none tracking-[-0.04em] text-maroon/30 transition-colors group-hover:text-maroon">
                        {String(story.seriesOrder ?? 0).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[clamp(18px,1.7vw,23px)] font-bold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-maroon">
                          {story.title}
                        </span>
                        <span className="mt-1 block text-[12.5px] text-slate-ink">
                          {story.format} · {readingLabel(story.readingMinutes)}
                        </span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 pl-14 sm:pl-0">
                      {story.verdict ? <VerdictPill verdict={story.verdict} /> : null}
                      <ArrowUpRight className="size-4 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

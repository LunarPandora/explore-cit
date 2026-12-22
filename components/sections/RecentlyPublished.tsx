import Link from "next/link";
import {
  formatDate,
  initiativeById,
  latestStories,
  readingLabel,
  storyHref,
} from "@/data/editorial";
import { ArrowRight } from "@/components/ui/Icons";
import { VerdictPill } from "@/components/editorial/StoryBits";

export function RecentlyPublished() {
  const recent = latestStories(6);

  return (
    <section
      aria-labelledby="recent-title"
      className="relative isolate overflow-hidden bg-maroon-ink py-[clamp(64px,7vw,108px)] text-white"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2
            id="recent-title"
            className="max-w-[16ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em]"
          >
            The running record.
          </h2>
          <div className="max-w-[40ch]">
            <p className="text-[15px] leading-[1.7] text-white/75">
              A dated ledger of the newest stories across the four initiatives, newest first. No
              cards, no grid: just what was published and when.
            </p>
            <Link
              href="/stories"
              className="group mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold transition-colors hover:text-white"
            >
              Open Discover
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <ol className="mt-10 border-t border-white/15">
          {recent.map((story) => {
            const info = initiativeById(story.initiative);
            return (
              <li key={story.slug} className="border-b border-white/12">
                <Link
                  href={storyHref(story)}
                  className="group grid gap-x-6 gap-y-2 rounded-[16px] px-1 py-5 transition-colors hover:bg-white/[0.05] sm:grid-cols-12 sm:items-baseline sm:px-3"
                >
                  <time
                    dateTime={story.publishedAt}
                    className="text-[12.5px] font-semibold text-gold sm:col-span-2"
                  >
                    {formatDate(story.publishedAt, "short")}
                  </time>
                  <div className="min-w-0 sm:col-span-7">
                    <h3 className="text-[clamp(19px,1.9vw,27px)] font-bold leading-[1.12] tracking-[-0.025em] text-white transition-colors group-hover:text-gold">
                      {story.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-white/60">
                      {info.name}
                      {story.series ? ` · ${story.series}` : ` · ${story.format}`} ·{" "}
                      {readingLabel(story.readingMinutes)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:col-span-3 sm:justify-end">
                    {story.verdict ? <VerdictPill verdict={story.verdict} /> : null}
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

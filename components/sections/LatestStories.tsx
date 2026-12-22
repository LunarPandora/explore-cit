import Link from "next/link";
import {
  challengeStory,
  lightningStory,
  nextChapterStory,
  shavingStory,
  storyHref,
  uProjectStory,
  waterStory,
} from "@/data/editorial";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { StoryCard } from "@/components/editorial/StoryCard";
import { StoryCover, StoryCredits } from "@/components/editorial/StoryBits";

export function LatestStories() {
  return (
    <section
      aria-labelledby="latest-title"
      className="bg-paper py-[clamp(64px,7vw,108px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2
            id="latest-title"
            className="max-w-[16ch] text-[clamp(32px,4vw,56px)] font-black leading-[0.96] tracking-[-0.045em] text-ink"
          >
            Fresh from the four initiatives
          </h2>
          <Link
            href="/stories"
            className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
          >
            Discover all stories
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          {/* Lead photo story */}
          <article className="group lg:col-span-7">
            <Link
              href={storyHref(uProjectStory)}
              aria-hidden="true"
              tabIndex={-1}
              className="block overflow-hidden rounded-[clamp(22px,2.6vw,34px)]"
            >
              <StoryCover
                visual={uProjectStory.visual}
                className="aspect-[16/10] w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </Link>
            <h3 className="mt-5 text-[clamp(25px,2.7vw,40px)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              <Link href={storyHref(uProjectStory)} className="transition-colors hover:text-maroon">
                {uProjectStory.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.7] text-slate-ink">
              {uProjectStory.excerpt}
            </p>
            <StoryCredits story={uProjectStory} className="mt-4">
              <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                Illustrative project
              </span>
            </StoryCredits>
            <Link
              href={storyHref(uProjectStory)}
              className="group/link mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-maroon transition-colors hover:text-ink"
            >
              Read the project story
              <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
            </Link>
          </article>

          {/* Two text-only stories, set as journal entries */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="border-t border-line pt-6">
              <StoryCard story={nextChapterStory} variant="text" />
            </div>
            <div className="border-t border-line pt-6">
              <StoryCard story={challengeStory} variant="text" />
            </div>
            <div className="mt-auto rounded-[22px] bg-paper-2 p-5">
              <p className="text-[13.5px] leading-relaxed text-slate-ink">
                <span className="font-semibold text-ink">About this mockup.</span> Every story here
                is illustrative sample content for design review. Bylines are fictional, and no
                article reports a real CIT student or research result.
              </p>
            </div>
          </div>

          {/* Second row: typographic cover plus two text stories */}
          <div className="border-t border-line pt-10 lg:col-span-5">
            <StoryCard story={lightningStory} variant="photo" />
          </div>
          <div className="border-t border-line pt-10 lg:col-span-4">
            <StoryCard story={waterStory} variant="text" />
          </div>
          <div className="border-t border-line pt-10 lg:col-span-3">
            <StoryCard story={shavingStory} variant="text" />
          </div>
        </div>
      </div>
    </section>
  );
}

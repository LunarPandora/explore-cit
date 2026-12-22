import Link from "next/link";
import {
  featuredStory,
  initiativeById,
  storyHref,
  wonderJarSeries,
  wonderJarStories,
} from "@/data/editorial";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { StoryCover, StoryCredits } from "@/components/editorial/StoryBits";

export function JournalFeatured() {
  const story = featuredStory;
  const info = initiativeById(story.initiative);
  const total = story.seriesOrder ? wonderJarStories.length : undefined;

  return (
    <section
      aria-labelledby="journal-featured-title"
      className="relative isolate overflow-hidden bg-[#15161a] py-[clamp(56px,6vw,96px)] text-white"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-4 hidden select-none text-[clamp(180px,24vw,360px)] font-black leading-none tracking-[-0.06em] text-white/[0.045] lg:block"
      >
        01
      </span>

      <div className="shell relative">
        <div className="grid items-center gap-x-12 gap-y-9 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h2
              id="journal-featured-title"
              className="text-[clamp(36px,4.4vw,64px)] font-black leading-[0.98] tracking-[-0.045em]"
            >
              <Link href={storyHref(story)} className="transition-colors hover:text-gold">
                {story.title}
              </Link>
            </h2>

            <p className="mt-5 max-w-[48ch] text-[clamp(16px,1.35vw,18.5px)] leading-[1.7] text-white/75">
              {story.excerpt}
            </p>

            {story.claim ? (
              <blockquote className="mt-5 max-w-[46ch] border-l-2 border-gold/80 pl-4 text-[14.5px] leading-[1.65] text-white/80">
                “{story.claim}”
              </blockquote>
            ) : null}

            <StoryCredits story={story} tone="dark" className="mt-6">
              {total ? (
                <span className="text-[12.5px] font-semibold text-gold">
                  Story {String(story.seriesOrder).padStart(2, "0")} of {String(total).padStart(2, "0")}
                </span>
              ) : null}
            </StoryCredits>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={storyHref(story)}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-gold px-6 text-[14.5px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
              >
                Read the full story
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={wonderJarSeries.path}
                className="group inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[14px] font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                {info.name} · Wonder Jar series
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Link
              href={storyHref(story)}
              tabIndex={-1}
              aria-hidden="true"
              className="block overflow-hidden rounded-[clamp(24px,3vw,40px)] ring-1 ring-white/10"
            >
              <StoryCover
                visual={story.visual}
                priority
                className="aspect-[16/11] w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

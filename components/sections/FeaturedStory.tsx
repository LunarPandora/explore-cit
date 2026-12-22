import Link from "next/link";
import { featuredStory, storyHref, initiativeById } from "@/data/editorial";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { StoryCover, StoryCredits } from "@/components/editorial/StoryBits";

export function FeaturedStory() {
  const story = featuredStory;
  const info = initiativeById(story.initiative);
  const seriesHref = story.seriesSlug ? `/${info.id}/${story.seriesSlug}` : `/${info.id}`;

  return (
    <section
      aria-labelledby="featured-title"
      className="relative overflow-hidden bg-paper pt-[clamp(40px,5vw,72px)]"
    >
      <div className="shell">
        <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h2
              id="featured-title"
              className="text-[clamp(34px,4.4vw,62px)] font-black leading-[0.98] tracking-[-0.045em] text-ink"
            >
              <Link href={storyHref(story)} className="transition-colors hover:text-maroon">
                {story.title}
              </Link>
            </h2>
            <p className="mt-5 max-w-[48ch] text-[clamp(16.5px,1.4vw,19.5px)] leading-[1.7] text-slate-ink">
              {story.excerpt}
            </p>
            <StoryCredits story={story} className="mt-6" />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={storyHref(story)}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14.5px] font-semibold text-white shadow-[0_16px_34px_-16px_rgba(128,5,7,0.7)] transition-colors hover:bg-maroon-deep"
              >
                Read the story
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={seriesHref}
                className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
              >
                Wonder Jar series
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-6 max-w-[46ch] text-[12.5px] leading-relaxed text-slate-ink">
              Sample article: the byline is illustrative and the story is part of the Explore Calvin
              editorial mockup.
            </p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Link
              href={storyHref(story)}
              aria-hidden="true"
              tabIndex={-1}
              className="block overflow-hidden rounded-[clamp(24px,3vw,40px)] shadow-[0_40px_90px_-52px_rgba(23,24,28,0.55)]"
            >
              <StoryCover
                visual={story.visual}
                priority
                className="aspect-[4/3] w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] sm:aspect-[16/11]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

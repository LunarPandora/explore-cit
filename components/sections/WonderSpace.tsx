import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { initiativeById, initiativeHubs, wonderJarStories, wonderJarSeries } from "@/data/editorial";
import { VerdictPill, StoryMeta } from "@/components/editorial/StoryBits";

const item = initiativeById("wonder-space");
const hub = initiativeHubs["wonder-space"];
const featuredSlugs = ["lightning-same-place-twice", "eight-glasses-of-water", "shaving-hair-thicker"];
const jarStories = featuredSlugs
  .map((slug) => wonderJarStories.find((story) => story.slug === slug))
  .filter((story): story is NonNullable<typeof story> => Boolean(story));

export function WonderSpace() {
  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="relative overflow-hidden bg-paper py-[clamp(72px,8vw,124px)]"
    >
      <div className="shell relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-0 hidden select-none text-[clamp(140px,17vw,270px)] font-black leading-none tracking-[-0.06em] text-maroon/[0.05] lg:block"
        >
          01
        </div>

        <div className="relative grid items-start gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                id={`${item.id}-title`}
                className="text-[clamp(44px,5.2vw,86px)] font-black leading-[0.93] tracking-[-0.045em] text-ink"
              >
                Wonder Space
              </h2>
              <p className="mt-5 max-w-[17ch] text-[clamp(21px,1.9vw,28px)] font-light leading-[1.3] tracking-[-0.01em] text-ink/85">
                {item.character}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-6">
              <p className="max-w-[46ch] text-[16.5px] leading-[1.7] text-slate-ink">{hub.intro}</p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/wonder-space"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-5 text-[14px] font-semibold text-white transition-colors hover:bg-maroon-deep"
              >
                Explore Wonder Space
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={wonderJarSeries.path}
                className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
              >
                Wonder Jar series
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative isolate overflow-hidden rounded-[clamp(24px,2.8vw,36px)] bg-maroon p-6 text-white shadow-[0_36px_80px_-48px_rgba(128,5,7,0.8)] sm:p-9">
              <h3 className="text-[clamp(28px,3.2vw,46px)] font-black leading-[0.98] tracking-[-0.04em]">
                Wonder Jar — Myth or Not
              </h3>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-white/80">
                Six familiar claims, each held up to the light: what is claimed, what the evidence
                shows, and a verdict that tries to be fair.
              </p>

              <ul className="mt-6">
                {jarStories.map((story) => (
                  <li key={story.slug} className="border-t border-white/15">
                    <Link
                      href={`/stories/${story.slug}`}
                      className="group flex items-center gap-4 py-4"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[clamp(17px,1.6vw,22px)] font-semibold leading-snug tracking-[-0.02em] transition-colors group-hover:text-gold">
                          {story.title}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-2">
                          {story.verdict ? <VerdictPill verdict={story.verdict} /> : null}
                          {story.preview ? (
                            <span className="rounded-full border border-white/25 px-2.5 py-0.5 text-[11.5px] font-semibold text-white/80">
                              Preview
                            </span>
                          ) : null}
                          <StoryMeta story={story} tone="dark" showAuthor={false} />
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-white/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={wonderJarSeries.path}
                className="group mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold transition-colors hover:text-white"
              >
                View all six questions in the series
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

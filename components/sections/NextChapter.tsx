import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { chapters } from "@/data/explore";
import { initiativeById, initiativeHubs, nextChapterStory, storyHref } from "@/data/editorial";
import { StoryCover, StoryCredits } from "@/components/editorial/StoryBits";

const item = initiativeById("next-chapter");
const hub = initiativeHubs["next-chapter"];
const stepLinks = chapters.filter((link) =>
  ["Explore Study Programs", "Schedule a Visit", "Tuition & Scholarships", "Admissions FAQ"].includes(
    link.label,
  ),
);

export function NextChapter() {
  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="relative overflow-hidden bg-paper-2 py-[clamp(72px,8vw,124px)]"
    >
      <div className="shell">
        <div className="grid items-start gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                id={`${item.id}-title`}
                className="text-[clamp(42px,5.2vw,84px)] font-black leading-[0.93] tracking-[-0.045em] text-ink"
              >
                Your Next Chapter
              </h2>
              <p className="mt-5 max-w-[18ch] text-[clamp(21px,1.9vw,28px)] font-light leading-[1.3] text-ink/85">
                {item.character}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-6">
              <p className="max-w-[46ch] text-[16.5px] leading-[1.7] text-slate-ink">{hub.intro}</p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <p className="text-[14.5px] leading-relaxed text-slate-ink">
                These steps open real pages on calvin.ac.id:
              </p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {stepLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex h-11 items-center gap-2 rounded-full border border-ink/12 bg-white/65 px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="size-3.5 opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-7">
              <Link
                href="/next-chapter"
                className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
              >
                Visit Your Next Chapter
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <article className="group">
              <Link
                href={storyHref(nextChapterStory)}
                aria-hidden="true"
                tabIndex={-1}
                className="block overflow-hidden rounded-[clamp(22px,2.6vw,34px)] bg-paper shadow-[0_30px_60px_-42px_rgba(23,24,28,0.5)]"
              >
                <StoryCover
                  visual={nextChapterStory.visual}
                  className="aspect-[16/10] w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  sizes="(min-width: 1024px) 54vw, 100vw"
                />
              </Link>
              <h3 className="mt-5 max-w-[22ch] text-[clamp(26px,2.9vw,42px)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
                <Link href={storyHref(nextChapterStory)} className="transition-colors hover:text-maroon">
                  {nextChapterStory.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.7] text-slate-ink">
                {nextChapterStory.excerpt}
              </p>
              <StoryCredits story={nextChapterStory} className="mt-4">
                <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                  Illustrative field guide
                </span>
              </StoryCredits>
              <Link
                href={storyHref(nextChapterStory)}
                className="group/link mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-maroon transition-colors hover:text-ink"
              >
                Read the field guide
                <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

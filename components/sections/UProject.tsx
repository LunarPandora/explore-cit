import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { initiativeById, initiativeHubs, storyHref, uProjectStory } from "@/data/editorial";
import { StoryCover, StoryCredits } from "@/components/editorial/StoryBits";

const item = initiativeById("u-project");
const hub = initiativeHubs["u-project"];

export function UProject() {
  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="relative isolate overflow-hidden bg-maroon-deep py-[clamp(72px,8vw,124px)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-1/2 -z-10 hidden -translate-y-1/2 select-none text-[clamp(420px,52vw,820px)] font-black leading-none tracking-[-0.08em] text-transparent lg:block"
        style={{ WebkitTextStroke: "1.5px rgba(252, 175, 23, 0.2)" }}
      >
        U
      </div>
      <div className="shell">
        <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                id={`${item.id}-title`}
                className="text-[clamp(44px,5.4vw,88px)] font-black leading-[0.93] tracking-[-0.045em]"
              >
                The <span className="text-gold">U</span> Project
              </h2>
              <p className="mt-5 max-w-[18ch] text-[clamp(21px,1.9vw,28px)] font-light leading-[1.3] text-white/85">
                {item.character}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-6">
              <p className="max-w-[46ch] text-[16.5px] leading-[1.7] text-white/75">{hub.intro}</p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={storyHref(uProjectStory)}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-gold px-5 text-[14px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
              >
                Read the project story
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/u-project"
                className="group inline-flex items-center gap-1.5 border-b border-white/30 pb-1 text-[14px] font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                Visit The U Project
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div>
              <Link
                href={storyHref(uProjectStory)}
                aria-hidden="true"
                tabIndex={-1}
                className="block overflow-hidden rounded-[clamp(22px,2.6vw,36px)] bg-maroon-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]"
              >
                <StoryCover
                  visual={uProjectStory.visual}
                  className="aspect-[16/10] w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 54vw, 100vw"
                />
              </Link>

              <div className="relative z-10 mx-3 -mt-10 rounded-[24px] bg-paper p-5 text-ink shadow-[0_28px_60px_-30px_rgba(0,0,0,0.6)] sm:mx-6 sm:p-7">
                <h3 className="text-[clamp(22px,2.2vw,32px)] font-bold leading-[1.06] tracking-[-0.03em]">
                  <Link href={storyHref(uProjectStory)} className="transition-colors hover:text-maroon">
                    {uProjectStory.title}
                  </Link>
                </h3>
                <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.65] text-slate-ink">
                  {uProjectStory.excerpt}
                </p>
                <StoryCredits story={uProjectStory} className="mt-4">
                  <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                    Illustrative mock project
                  </span>
                </StoryCredits>
                <Link
                  href={storyHref(uProjectStory)}
                  className="group mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-maroon transition-colors hover:text-ink"
                >
                  Read the project story
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

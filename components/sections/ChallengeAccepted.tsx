import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { conviction, initiatives } from "@/data/explore";
import { challengeStory, initiativeHubs, storyHref } from "@/data/editorial";

const item = initiatives[3];
const hub = initiativeHubs["challenge-accepted"];

export function ChallengeAccepted() {
  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="relative isolate overflow-hidden bg-[#121216] py-[clamp(72px,8vw,124px)] text-white"
    >
      <div className="shell">
        <div className="grid items-end gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2
                id={`${item.id}-title`}
                className="text-[clamp(42px,9vw,124px)] font-black leading-[0.86] tracking-[-0.05em]"
              >
                <span className="block">Challenge</span>
                <span className="block pl-[8%] italic text-gold lg:pl-[14%]">Accepted!</span>
              </h2>
              <p className="mt-6 max-w-[22ch] text-[clamp(21px,1.9vw,28px)] font-light leading-[1.3] text-white/85">
                {item.character}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-6">
              <p className="max-w-[52ch] text-[16.5px] leading-[1.7] text-white/75">{hub.intro}</p>
            </Reveal>

            <Reveal delay={0.12} className="mt-8">
              <figure className="border-l-2 border-gold/60 pl-5">
                <blockquote className="max-w-[50ch] text-[clamp(18px,1.7vw,23px)] font-light leading-[1.45] tracking-[-0.01em] text-white/85">
                  “{conviction.text}”
                </blockquote>
                <figcaption className="mt-2 text-[12.5px] text-white/55">
                  {conviction.source}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={storyHref(challengeStory)}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-gold px-5 text-[14px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
              >
                Take Challenge 01
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/challenge-accepted"
                className="group inline-flex items-center gap-1.5 border-b border-white/30 pb-1 text-[14px] font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                Visit Challenge Accepted!
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-[clamp(24px,2.6vw,34px)] border border-white/12 bg-white/[0.06] p-6 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8">
              <h3 className="text-[clamp(25px,2.6vw,36px)] font-black leading-[1] tracking-[-0.035em]">
                The claim on the wall
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/75">{challengeStory.excerpt}</p>
              <ol className="mt-5 flex flex-col gap-2.5 border-t border-white/12 pt-5">
                {["Choose your first move", "See what that move opens", "Try a second move and compare"].map(
                  (step, i) => (
                    <li key={step} className="flex items-center gap-3 text-[14px] text-white/80">
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] font-bold text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ),
                )}
              </ol>
              <p className="mt-5 text-[13px] text-white/60">Challenge 01 · Interactive preview</p>
              <Link
                href={storyHref(challengeStory)}
                className="group mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold transition-colors hover:text-white"
              >
                Open the challenge
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

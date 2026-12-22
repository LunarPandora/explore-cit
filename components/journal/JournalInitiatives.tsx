import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  challengeStory,
  initiativeHubs,
  readingLabel,
  storiesFor,
  storyHref,
  wonderJarSeries,
  wonderJarStories,
} from "@/data/editorial";
import { StoryCover, VerdictPill } from "@/components/editorial/StoryBits";

const wonderJarHighlights = wonderJarStories
  .filter((story) => story.slug !== "ten-percent-brain-myth")
  .slice(0, 3);

export function JournalInitiatives() {
  const wonder = initiativeHubs["wonder-space"];
  const uProject = initiativeHubs["u-project"];
  const nextChapter = initiativeHubs["next-chapter"];
  const challenge = initiativeHubs["challenge-accepted"];

  const uStories = storiesFor("u-project");
  const uLead = uStories[0];
  const nextStories = storiesFor("next-chapter");
  const challengeStories = [
    challengeStory,
    ...storiesFor("challenge-accepted").filter((s) => s.slug !== challengeStory.slug),
  ];

  return (
    <section
      id="initiatives"
      aria-labelledby="journal-initiatives-title"
      className="scroll-mt-24 bg-paper pb-[clamp(64px,7vw,108px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-line pt-8">
          <h2
            id="journal-initiatives-title"
            className="max-w-[16ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Browse by initiative
          </h2>
          <p className="max-w-[44ch] text-[15px] leading-[1.7] text-slate-ink">
            Four initiatives, four ways of looking. Each one has its own character and its own way
            of telling a story.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* 01 — Wonder Space: paper index with the current series */}
          <article className="relative isolate flex flex-col overflow-hidden rounded-[clamp(26px,2.8vw,38px)] bg-paper-2 p-6 sm:p-9 lg:col-span-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-2 hidden select-none text-[clamp(120px,14vw,220px)] font-black leading-none tracking-[-0.06em] text-maroon/[0.06] sm:block"
            >
              01
            </span>
            <h3 className="text-[clamp(32px,3.4vw,52px)] font-black leading-[0.96] tracking-[-0.04em] text-ink">
              Wonder Space
            </h3>
            <p className="mt-2 text-[clamp(20px,1.9vw,27px)] font-medium leading-tight tracking-[-0.015em] text-maroon">
              {wonder.heading}
            </p>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-slate-ink">
              {wonder.character} Wonder Jar — Myth or Not puts six familiar claims under review,
              each with a verdict that tries to be fair.
            </p>

            <div className="relative mt-6 rounded-[24px] border border-line bg-white/70 p-5">
              <h4 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                {wonderJarSeries.name}
              </h4>
              <ul className="mt-2">
                {wonderJarHighlights.map((story) => (
                  <li key={story.slug} className="border-t border-line">
                    <Link
                      href={storyHref(story)}
                      className="group flex items-start justify-between gap-4 py-3.5"
                    >
                      <span className="min-w-0">
                        <span className="block text-[16.5px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-maroon">
                          {story.title}
                        </span>
                        <span className="mt-1 block text-[12.5px] text-slate-ink">
                          {story.format} · {readingLabel(story.readingMinutes)}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {story.verdict ? <VerdictPill verdict={story.verdict} /> : null}
                        <ArrowUpRight className="size-4 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
              <Link
                href="/wonder-space"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-maroon px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
              >
                Explore Wonder Space
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={wonderJarSeries.path}
                className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
              >
                View the series
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>

          {/* 03 — Your Next Chapter: numbered reading path */}
          <article className="flex flex-col rounded-[clamp(26px,2.8vw,38px)] border border-line bg-white/65 p-6 sm:p-9 lg:col-span-5">
            <h3 className="text-[clamp(30px,3vw,44px)] font-black leading-[0.98] tracking-[-0.04em] text-ink">
              Your Next Chapter
            </h3>
            <p className="mt-2 text-[clamp(19px,1.8vw,25px)] font-medium leading-tight tracking-[-0.015em] text-maroon">
              {nextChapter.heading}
            </p>
            <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.7] text-slate-ink">
              {nextChapter.character} Guidance for exploring interests, pathways and university
              life without turning a decision into a deadline.
            </p>

            <ol className="mt-6 border-t border-line">
              {nextStories.map((story, index) => (
                <li key={story.slug} className="border-b border-line">
                  <Link href={storyHref(story)} className="group flex items-start gap-4 py-4">
                    <span className="w-9 shrink-0 text-[26px] font-black leading-none tracking-[-0.04em] text-maroon/30 transition-colors group-hover:text-maroon">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17.5px] font-bold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-maroon">
                        {story.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] text-slate-ink">
                        {story.format} · {story.topic} · {readingLabel(story.readingMinutes)}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                  </Link>
                </li>
              ))}
            </ol>

            <p className="mt-5 border-l-2 border-gold pl-4 text-[14.5px] leading-[1.65] text-slate-ink">
              “What do I want to get better at over the next few years?” A friendlier question than
              “what will I be?”
            </p>

            <div className="mt-auto pt-6">
              <Link
                href="/next-chapter"
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
              >
                Explore Your Next Chapter
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>

          {/* 02 — The U Project: photo-led maroon block */}
          <article className="relative isolate flex flex-col overflow-hidden rounded-[clamp(26px,2.8vw,38px)] bg-maroon-deep p-6 text-white sm:p-8 lg:col-span-5">
            {uLead ? (
              <Link
                href={storyHref(uLead)}
                aria-hidden="true"
                tabIndex={-1}
                className="group block overflow-hidden rounded-[22px]"
              >
                <StoryCover
                  visual={uLead.visual}
                  className="aspect-[16/9] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                />
              </Link>
            ) : null}
            <h3 className="mt-6 text-[clamp(30px,3vw,44px)] font-black leading-[0.98] tracking-[-0.04em]">
              The <span className="text-gold">U</span> Project
            </h3>
            <p className="mt-2 text-[clamp(19px,1.8vw,25px)] font-light leading-tight text-gold">
              {uProject.heading}
            </p>
            <p className="mt-2 max-w-[44ch] text-[14.5px] leading-[1.7] text-white/75">
              {uProject.character} Process and photographs, not only the finished result.
            </p>

            <ul className="mt-5">
              {uStories.map((story) => (
                <li key={story.slug} className="border-t border-white/15">
                  <Link
                    href={storyHref(story)}
                    className="group flex items-start justify-between gap-4 py-3.5"
                  >
                    <span className="min-w-0">
                      <span className="block text-[16px] font-semibold leading-snug tracking-[-0.015em] text-white transition-colors group-hover:text-gold">
                        {story.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] text-white/60">
                        {story.format} · {readingLabel(story.readingMinutes)}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-white/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <Link
                href="/u-project"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-[13.5px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
              >
                Visit The U Project
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>

          {/* 04 — Challenge Accepted!: dark typographic prompt */}
          <article className="relative isolate flex flex-col overflow-hidden rounded-[clamp(26px,2.8vw,38px)] bg-[#15161a] p-6 text-white sm:p-9 lg:col-span-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 right-2 hidden select-none text-[clamp(150px,18vw,280px)] font-black leading-none tracking-[-0.08em] text-white/[0.045] sm:block"
            >
              04
            </span>
            <h3 className="text-[clamp(30px,3vw,44px)] font-black leading-[0.98] tracking-[-0.04em]">
              Challenge Accepted!
            </h3>
            <p className="mt-3 max-w-[18ch] text-[clamp(28px,3.2vw,48px)] font-black leading-[1.02] tracking-[-0.04em] text-gold">
              What would you check first?
            </p>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-white/70">
              {challenge.character} {challenge.heading} Each challenge starts with a familiar claim,
              offers a few ways in and leaves room for your own reasoning. Three prompts are open in
              this mockup.
            </p>

            <ol className="relative mt-5 grid gap-3 border-t border-white/12 pt-4 sm:grid-cols-3">
              {[
                ["01", "Read the setup"],
                ["02", "Choose a first move"],
                ["03", "Compare what changes"],
              ].map(([number, label]) => (
                <li key={number} className="flex items-baseline gap-2">
                  <span className="text-[12px] font-semibold text-gold">{number}</span>
                  <span className="text-[13.5px] leading-snug text-white/75">{label}</span>
                </li>
              ))}
            </ol>

            <ul className="relative mt-5">
              {challengeStories.map((story) => (
                <li key={story.slug} className="border-t border-white/12">
                  <Link
                    href={storyHref(story)}
                    className="group flex items-start justify-between gap-4 py-3.5"
                  >
                    <span className="min-w-0">
                      <span className="block text-[17px] font-semibold leading-snug tracking-[-0.015em] text-white transition-colors group-hover:text-gold">
                        {story.title}
                      </span>
                      <span className="mt-1.5 block line-clamp-2 text-[13.5px] leading-snug text-white/65">
                        {story.excerpt}
                      </span>
                      <span className="mt-1 block text-[12.5px] text-white/55">
                        {story.format} · {readingLabel(story.readingMinutes)}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-white/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="relative mt-auto pt-6">
              <Link
                href="/challenge-accepted"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-[13.5px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
              >
                Visit Challenge Accepted!
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { wonderLinks } from "@/data/explore";
import {
  challengeStory,
  challengeThreeStory,
  challengeTwoStory,
  editorPicks,
  formatDate,
  initiativeById,
  latestStories,
  readingLabel,
  stories,
  storyHref,
} from "@/data/editorial";

const picks = editorPicks
  .map((pick) => {
    const story = stories.find((entry) => entry.slug === pick.slug);
    return story ? { story, note: pick.note } : null;
  })
  .filter((pick): pick is NonNullable<typeof pick> => Boolean(pick));

export function JournalMore() {
  const recent = latestStories(5, "ten-percent-brain-myth");
  const challenges = [challengeStory, challengeTwoStory, challengeThreeStory];
  const discoveries = wonderLinks.slice(0, 4);

  return (
    <section
      id="more"
      aria-labelledby="journal-more-title"
      className="scroll-mt-24 bg-paper py-[clamp(64px,7vw,108px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-line pt-8">
          <h2
            id="journal-more-title"
            className="max-w-[14ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
          >
            More to explore
          </h2>
          <p className="max-w-[44ch] text-[15px] leading-[1.7] text-slate-ink">
            Recently published, editor-selected stories, more challenges and related discoveries.
          </p>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          {/* Recently published */}
          <div className="lg:col-span-5">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              Recently published
            </h3>
            <ol className="mt-4 border-t border-ink/10">
              {recent.map((story) => (
                <li key={story.slug} className="border-b border-ink/10">
                  <Link href={storyHref(story)} className="group flex gap-4 py-3.5">
                    <time
                      dateTime={story.publishedAt}
                      className="w-[84px] shrink-0 pt-0.5 text-[12.5px] font-semibold leading-snug text-maroon"
                    >
                      {formatDate(story.publishedAt, "short")}
                    </time>
                    <span className="min-w-0">
                      <span className="block text-[17px] font-bold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-maroon">
                        {story.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] text-slate-ink">
                        {initiativeById(story.initiative).name} · {story.topic} ·{" "}
                        {readingLabel(story.readingMinutes)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          {/* Editor's shelf — illustrative picks, no metrics */}
          <div className="lg:col-span-4">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              Editor&apos;s shelf
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-ink">
              Illustrative picks chosen by the mock editorial team. No reader data is used.
            </p>
            <ul className="mt-5 flex flex-col gap-5">
              {picks.map(({ story, note }) => (
                <li key={story.slug} className="border-t border-ink/10 pt-4 first:border-t-0 first:pt-0">
                  <Link href={storyHref(story)} className="group block">
                    <span className="block text-[17px] font-bold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-maroon">
                      {story.title}
                    </span>
                    <span className="mt-1 block text-[12.5px] text-slate-ink">
                      {initiativeById(story.initiative).name} · {story.topic}
                    </span>
                    <span className="mt-1.5 block text-[14px] leading-[1.65] text-slate-ink">
                      {note}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-maroon transition-colors group-hover:text-ink">
                      Read the story
                      <ArrowRight className="size-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More challenges */}
          <div className="lg:col-span-3">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              More challenges
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-ink">
              Short prompts that give you a first move and room to think.
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {challenges.map((story) => (
                <li key={story.slug}>
                  <Link
                    href={storyHref(story)}
                    className="group flex items-start justify-between gap-3 rounded-[20px] border border-ink/10 bg-white/60 p-4 transition-colors hover:border-maroon"
                  >
                    <span className="min-w-0">
                      <span className="block text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-maroon">
                        {story.title}
                      </span>
                      <span className="mt-1 block text-[12px] text-slate-ink">
                        {story.format} · {readingLabel(story.readingMinutes)}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/challenge-accepted"
              className="group mt-4 inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
            >
              All Challenge Accepted!
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Related discoveries on calvin.ac.id */}
        <div className="mt-14 border-t border-line pt-7">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink">
              Related discoveries on calvin.ac.id
            </h3>
            <p className="text-[13px] text-slate-ink">Real CIT pages, opened in a new tab.</p>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {discoveries.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between gap-4 rounded-[22px] border border-ink/10 bg-white/60 p-4 transition-colors hover:border-maroon"
                >
                  <span>
                    <span className="block text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-maroon">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-slate-ink">
                      {link.note}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 self-end text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

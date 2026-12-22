"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { initiatives } from "@/data/explore";
import { journalTopics, initiativeById, storyHref } from "@/data/editorial";
import type { InitiativeId, Story } from "@/data/editorial";
import { ArrowRight, CloseIcon, SearchIcon } from "@/components/ui/Icons";
import { StoryCover, StoryCredits } from "@/components/editorial/StoryBits";

const PAGE = 8;

type InitiativeFilter = "all" | InitiativeId;
type TopicFilter = "all" | string;

type LayoutKind = "feature" | "row-right" | "row-left" | "pair-main" | "pair-side" | "support" | "medium";

function layoutForIndex(index: number): { kind: LayoutKind; span: string } {
  if (index === 0) return { kind: "feature", span: "lg:col-span-12" };
  if (index === 1) return { kind: "row-right", span: "lg:col-span-12" };
  if (index === 2) return { kind: "row-left", span: "lg:col-span-12" };
  if (index === 3) return { kind: "pair-main", span: "lg:col-span-7" };
  if (index === 4) return { kind: "pair-side", span: "lg:col-span-5" };
  if (index <= 7) return { kind: "support", span: "lg:col-span-4" };
  const cycle = (index - 8) % 7;
  if (cycle <= 1) return { kind: "medium", span: "lg:col-span-6" };
  if (cycle <= 4) return { kind: "support", span: "lg:col-span-4" };
  return { kind: "medium", span: "lg:col-span-6" };
}

function TopicLabel({ story }: { story: Story }) {
  return <span className="text-[12.5px] font-semibold text-maroon">{story.topic}</span>;
}

function CoverLink({
  story,
  className,
  sizes,
}: {
  story: Story;
  className: string;
  sizes?: string;
}) {
  return (
    <Link
      href={storyHref(story)}
      aria-hidden="true"
      tabIndex={-1}
      className={`block overflow-hidden ${className}`}
    >
      <StoryCover
        visual={story.visual}
        sizes={sizes}
        className="aspect-[16/10] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
      />
    </Link>
  );
}

function ReadLink({ story, className = "" }: { story: Story; className?: string }) {
  return (
    <Link
      href={storyHref(story)}
      className={`group/link inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-maroon transition-colors hover:text-ink ${className}`}
    >
      Read the story
      <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  );
}

function JournalEntry({ story, index }: { story: Story; index: number }) {
  const { kind } = layoutForIndex(index);
  const href = storyHref(story);

  if (kind === "feature") {
    return (
      <article className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-12">
        <Link
          href={href}
          aria-hidden="true"
          tabIndex={-1}
          className="group block overflow-hidden rounded-[clamp(22px,2.6vw,34px)] lg:col-span-7"
        >
          <StoryCover
            visual={story.visual}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[16/10] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        </Link>
        <div className="min-w-0 lg:col-span-5">
          <h3 className="text-[clamp(28px,3vw,46px)] font-black leading-[1.02] tracking-[-0.04em] text-ink">
            <Link href={href} className="transition-colors hover:text-maroon">
              {story.title}
            </Link>
          </h3>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-slate-ink">{story.excerpt}</p>
          <StoryCredits story={story} showAuthor={false} className="mt-4">
            <TopicLabel story={story} />
          </StoryCredits>
          <Link
            href={href}
            className="group/link mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-maroon px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
          >
            Read the story
            <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </article>
    );
  }

  if (kind === "row-right" || kind === "row-left") {
    const imageRight = kind === "row-right";
    return (
      <article className="grid items-center gap-x-10 gap-y-5 border-t border-line pt-8 lg:grid-cols-12">
        <Link
          href={href}
          aria-hidden="true"
          tabIndex={-1}
          className={`group block overflow-hidden rounded-[clamp(20px,2.2vw,30px)] lg:col-span-5 ${
            imageRight
              ? "lg:order-2 lg:col-start-8 lg:row-start-1"
              : "lg:order-1 lg:row-start-1"
          }`}
        >
          <StoryCover
            visual={story.visual}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[16/11] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          />
        </Link>
        <div
          className={`min-w-0 lg:col-span-7 lg:row-start-1 ${
            imageRight ? "lg:order-1" : "lg:order-2 lg:col-start-6"
          }`}
        >
          <h3 className="text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
            <Link href={href} className="transition-colors hover:text-maroon">
              {story.title}
            </Link>
          </h3>
          <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.68] text-slate-ink">
            {story.excerpt}
          </p>
          <StoryCredits story={story} showAuthor={false} className="mt-3.5">
            <TopicLabel story={story} />
          </StoryCredits>
          <ReadLink story={story} className="mt-4" />
        </div>
      </article>
    );
  }

  if (kind === "pair-main") {
    return (
      <article className="group flex h-full flex-col">
        <CoverLink
          story={story}
          className="rounded-[clamp(22px,2.4vw,32px)]"
          sizes="(min-width: 1024px) 56vw, 100vw"
        />
        <h3 className="mt-4 text-[clamp(24px,2.3vw,32px)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
          <Link href={href} className="transition-colors hover:text-maroon">
            {story.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-ink">{story.excerpt}</p>
        <StoryCredits story={story} showAuthor={false} className="mt-3.5">
          <TopicLabel story={story} />
        </StoryCredits>
      </article>
    );
  }

  if (kind === "pair-side") {
    return (
      <article className="flex h-full flex-col rounded-[clamp(24px,2.4vw,32px)] bg-paper-2 p-5 sm:p-6">
        <CoverLink
          story={story}
          className="rounded-[20px]"
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
        <h3 className="mt-4 text-[clamp(20px,1.9vw,26px)] font-bold leading-[1.12] tracking-[-0.03em] text-ink">
          <Link href={href} className="transition-colors hover:text-maroon">
            {story.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-ink">{story.excerpt}</p>
        <StoryCredits story={story} showAuthor={false} className="mt-3.5">
          <TopicLabel story={story} />
        </StoryCredits>
        <ReadLink story={story} className="mt-auto pt-4" />
      </article>
    );
  }

  if (kind === "support") {
    return (
      <article className="group flex h-full flex-col">
        <CoverLink
          story={story}
          className="rounded-[22px]"
          sizes="(min-width: 1024px) 30vw, 100vw"
        />
        <h3 className="mt-3.5 text-[19px] font-bold leading-snug tracking-[-0.02em] text-ink">
          <Link href={href} className="transition-colors hover:text-maroon">
            {story.title}
          </Link>
        </h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-slate-ink">{story.excerpt}</p>
        <StoryCredits story={story} showAuthor={false} className="mt-3">
          <TopicLabel story={story} />
        </StoryCredits>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      <CoverLink
        story={story}
        className="rounded-[clamp(22px,2.4vw,30px)]"
        sizes="(min-width: 1024px) 48vw, 100vw"
      />
      <h3 className="mt-4 text-[clamp(22px,2vw,28px)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
        <Link href={href} className="transition-colors hover:text-maroon">
          {story.title}
        </Link>
      </h3>
      <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-ink">{story.excerpt}</p>
      <StoryCredits story={story} showAuthor={false} className="mt-3.5">
        <TopicLabel story={story} />
      </StoryCredits>
      <ReadLink story={story} className="mt-4" />
    </article>
  );
}

export function JournalLatest({ stories }: { stories: Story[] }) {
  const [query, setQuery] = useState("");
  const [initiative, setInitiative] = useState<InitiativeFilter>("all");
  const [topic, setTopic] = useState<TopicFilter>("all");
  const [visible, setVisible] = useState(PAGE);

  const trimmed = query.trim().toLowerCase();

  const topics = useMemo(() => {
    const found = new Set(stories.map((story) => story.topic));
    const ordered = journalTopics.filter((entry) => found.has(entry));
    const extras = [...found].filter((entry) => !journalTopics.includes(entry));
    return [...ordered, ...extras];
  }, [stories]);

  const searched = useMemo(() => {
    if (!trimmed) return stories;
    return stories.filter((story) => {
      const info = initiativeById(story.initiative);
      const haystack = [
        story.title,
        story.subtitle,
        story.excerpt,
        story.claim ?? "",
        story.series ?? "",
        story.format,
        story.topic,
        story.verdict ?? "",
        story.author,
        info.name,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [stories, trimmed]);

  const topicMatched = useMemo(
    () => searched.filter((story) => topic === "all" || story.topic === topic),
    [searched, topic],
  );

  const filtered = useMemo(
    () =>
      topicMatched.filter(
        (story) => initiative === "all" || story.initiative === initiative,
      ),
    [topicMatched, initiative],
  );

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;
  const hasActiveFilter = trimmed !== "" || initiative !== "all" || topic !== "all";

  function resetVisible() {
    setVisible(PAGE);
  }

  function changeQuery(value: string) {
    setQuery(value);
    resetVisible();
  }

  function changeInitiative(value: InitiativeFilter) {
    setInitiative(value);
    resetVisible();
  }

  function changeTopic(value: TopicFilter) {
    setTopic(value);
    resetVisible();
  }

  function clearAll() {
    setQuery("");
    setInitiative("all");
    setTopic("all");
    setVisible(PAGE);
  }

  return (
    <section
      id="latest"
      aria-labelledby="journal-latest-title"
      className="scroll-mt-24 bg-paper py-[clamp(56px,7vw,104px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2
            id="journal-latest-title"
            className="max-w-[14ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Latest publications
          </h2>
          <p className="max-w-[44ch] text-[15px] leading-[1.7] text-slate-ink">
            New writing from all four initiatives. Search, filter by initiative or topic, and load
            more as you go.
          </p>
        </div>

        <div className="mt-8 rounded-[30px] border border-line bg-white/70 p-4 backdrop-blur-sm sm:p-5">
          <div className="relative">
            <label htmlFor="journal-search" className="sr-only">
              Search Explore Journal stories
            </label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-ink" />
            <input
              id="journal-search"
              type="search"
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              placeholder="Search stories, topics or authors"
              className="h-12 w-full scroll-mt-32 rounded-full border border-ink/10 bg-paper pl-11 pr-12 text-[15px] text-ink placeholder:text-slate-ink/75 transition-colors focus:border-maroon/50 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => changeQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-ink transition-colors hover:bg-paper-2 hover:text-ink"
              >
                <CloseIcon className="size-4" />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Filter by initiative"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 text-[12.5px] font-semibold text-slate-ink">Initiative</span>
            <button
              type="button"
              aria-pressed={initiative === "all"}
              onClick={() => changeInitiative("all")}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[13.5px] font-medium transition-colors ${
                initiative === "all"
                  ? "border-maroon bg-maroon text-white"
                  : "border-ink/12 bg-white/60 text-ink hover:border-maroon/40 hover:text-maroon"
              }`}
            >
              All initiatives
              <span className="text-[11.5px] opacity-65">{topicMatched.length}</span>
            </button>
            {initiatives.map((item) => {
              const on = initiative === item.id;
              const count = topicMatched.filter((story) => story.initiative === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => changeInitiative(item.id as InitiativeId)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[13.5px] font-medium transition-colors ${
                    on
                      ? "border-maroon bg-maroon text-white"
                      : "border-ink/12 bg-white/60 text-ink hover:border-maroon/40 hover:text-maroon"
                  }`}
                >
                  {item.name}
                  <span className="text-[11.5px] opacity-65">{count}</span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter by topic"
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 text-[12.5px] font-semibold text-slate-ink">Topic</span>
            <button
              type="button"
              aria-pressed={topic === "all"}
              onClick={() => changeTopic("all")}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                topic === "all"
                  ? "border-gold bg-gold text-maroon-ink"
                  : "border-ink/12 bg-white/60 text-ink hover:border-maroon/40 hover:text-maroon"
              }`}
            >
              All topics
              <span className="text-[11px] opacity-65">
                {searched.filter((story) => initiative === "all" || story.initiative === initiative).length}
              </span>
            </button>
            {topics.map((entry) => {
              const on = topic === entry;
              const count = searched.filter(
                (story) =>
                  (initiative === "all" || story.initiative === initiative) &&
                  story.topic === entry,
              ).length;
              return (
                <button
                  key={entry}
                  type="button"
                  aria-pressed={on}
                  onClick={() => changeTopic(entry)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                    on
                      ? "border-gold bg-gold text-maroon-ink"
                      : "border-ink/12 bg-white/60 text-ink hover:border-maroon/40 hover:text-maroon"
                  }`}
                >
                  {entry}
                  <span className="text-[11px] opacity-65">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
          <p aria-live="polite" className="text-[13px] text-slate-ink">
            Showing {shown.length} of {filtered.length} {filtered.length === 1 ? "story" : "stories"}
            {trimmed ? ` for “${query.trim()}”` : ""}
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
            >
              Clear search and filters
            </button>
          ) : null}
        </div>

        {shown.length > 0 ? (
          <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-12">
            {shown.map((story, index) => {
              const { span } = layoutForIndex(index);
              return (
                <div key={story.slug} className={span}>
                  <JournalEntry story={story} index={index} />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-[26px] border border-dashed border-ink/20 bg-white/50 px-6 py-12 text-center">
            <p className="text-[19px] font-semibold tracking-[-0.01em] text-ink">
              No stories match that search.
            </p>
            <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] leading-relaxed text-slate-ink">
              Try a different word, or clear the filters to see all stories.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-maroon px-5 text-[14px] font-semibold text-white transition-colors hover:bg-maroon-deep"
            >
              Clear search and filters
            </button>
          </div>
        )}

        {remaining > 0 ? (
          <div className="mt-12 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setVisible((value) => value + PAGE)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/20 bg-white/60 px-6 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
            >
              Load more stories
              <span className="text-[12.5px] font-medium opacity-70">({remaining} more)</span>
            </button>
          </div>
        ) : filtered.length > 0 && filtered.length > PAGE ? (
          <p className="mt-12 text-center text-[13px] text-slate-ink">
            You have reached the end of the list.
          </p>
        ) : null}
      </div>
    </section>
  );
}

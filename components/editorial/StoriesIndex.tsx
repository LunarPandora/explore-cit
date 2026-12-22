"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { featuredStory, initiativeById, storyHref } from "@/data/editorial";
import type { InitiativeId, Story } from "@/data/editorial";
import { initiatives } from "@/data/explore";
import { ArrowRight, CloseIcon, SearchIcon } from "@/components/ui/Icons";
import { StoryCard } from "./StoryCard";
import { StoryCover, StoryCredits } from "./StoryBits";

type Filter = "all" | InitiativeId;

const PAGE = 6;

export function StoriesIndex({ stories }: { stories: Story[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE);

  const trimmed = query.trim().toLowerCase();
  const showFeatured = filter === "all" && trimmed === "";

  const filtered = useMemo(() => {
    return stories.filter((story) => {
      if (filter !== "all" && story.initiative !== filter) return false;
      if (!trimmed) return true;
      const info = initiativeById(story.initiative);
      const haystack = [
        story.title,
        story.subtitle,
        story.excerpt,
        story.series ?? "",
        story.format,
        story.verdict ?? "",
        story.author,
        info.name,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [stories, filter, trimmed]);

  const list = showFeatured
    ? filtered.filter((story) => story.slug !== featuredStory.slug)
    : filtered;
  const shown = list.slice(0, visible);
  const remaining = list.length - shown.length;

  function resetVisible() {
    setVisible(PAGE);
  }

  function clearAll() {
    setQuery("");
    setFilter("all");
    setVisible(PAGE);
  }

  return (
    <div className="min-h-screen bg-paper">
      <section className="shell pb-[clamp(64px,8vw,112px)] pt-[clamp(108px,11vw,150px)]">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
          <h1 className="font-black leading-[0.92] tracking-[-0.05em] text-ink lg:col-span-8">
            <span className="block text-[clamp(46px,7vw,100px)]">Stories for</span>
            <span className="block text-[clamp(46px,7vw,100px)] text-maroon">the curious.</span>
          </h1>
          <p className="max-w-[44ch] text-[clamp(16.5px,1.4vw,19px)] leading-[1.65] text-slate-ink lg:col-span-4 lg:pb-2">
            New writing from Wonder Space, The U Project, Your Next Chapter and Challenge Accepted!.
            Read a myth review, follow a making project, or take a small challenge.
          </p>
        </div>

        <p className="mt-6 max-w-[76ch] text-[13px] leading-relaxed text-slate-ink">
          All stories on this page are illustrative editorial samples for the Explore Calvin design
          mockup. Author names are fictional and marked as illustrative.
        </p>

        <div className="mt-10 rounded-[28px] border border-line bg-white/70 p-4 backdrop-blur-sm sm:p-5">
          <div className="relative">
            <label htmlFor="story-search" className="sr-only">
              Search stories or topics
            </label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-ink" />
            <input
              id="story-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                resetVisible();
              }}
              placeholder="Search stories or topics"
              className="h-12 w-full rounded-full border border-ink/10 bg-paper pl-11 pr-12 text-[15px] text-ink placeholder:text-slate-ink/75 transition-colors focus:border-maroon/50 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  resetVisible();
                }}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-ink transition-colors hover:bg-paper-2 hover:text-ink"
              >
                <CloseIcon className="size-4" />
              </button>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[12.5px] font-semibold text-slate-ink">
              Initiative
            </span>
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => {
                setFilter("all");
                resetVisible();
              }}
              className={`inline-flex h-10 items-center rounded-full border px-4 text-[13.5px] font-medium transition-colors ${
                filter === "all"
                  ? "border-maroon bg-maroon text-white"
                  : "border-ink/12 bg-white/60 text-ink hover:border-maroon/40 hover:text-maroon"
              }`}
            >
              All stories
            </button>
            {initiatives.map((item) => {
              const on = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(item.id as InitiativeId);
                    resetVisible();
                  }}
                  className={`inline-flex h-10 items-center rounded-full border px-4 text-[13.5px] font-medium transition-colors ${
                    on
                      ? "border-maroon bg-maroon text-white"
                      : "border-ink/12 bg-white/60 text-ink hover:border-maroon/40 hover:text-maroon"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {showFeatured ? (
          <section aria-labelledby="listing-featured-title" className="mt-12">
            <div className="grid items-center gap-x-10 gap-y-7 lg:grid-cols-12">
              <Link
                href={storyHref(featuredStory)}
                tabIndex={-1}
                aria-hidden="true"
                className="block overflow-hidden rounded-[clamp(22px,2.6vw,34px)] lg:col-span-7"
              >
                <StoryCover
                  visual={featuredStory.visual}
                  className="aspect-[16/11] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.025]"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </Link>
              <div className="lg:col-span-5">
                <h2
                  id="listing-featured-title"
                  className="text-[clamp(32px,3.6vw,52px)] font-black leading-[0.98] tracking-[-0.04em] text-ink"
                >
                  <Link href={storyHref(featuredStory)} className="transition-colors hover:text-maroon">
                    {featuredStory.title}
                  </Link>
                </h2>
                <p className="mt-4 text-[clamp(15.5px,1.3vw,18px)] leading-[1.7] text-slate-ink">
                  {featuredStory.excerpt}
                </p>
                <StoryCredits story={featuredStory} className="mt-4" />
                <Link
                  href={storyHref(featuredStory)}
                  className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14px] font-semibold text-white transition-colors hover:bg-maroon-deep"
                >
                  Read the story
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <div className="mt-14 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <h2 className="text-[clamp(26px,2.7vw,38px)] font-bold leading-tight tracking-[-0.03em] text-ink">
            {showFeatured
              ? "More to read"
              : filter === "all"
                ? "Search results"
                : initiativeById(filter).name}
          </h2>
          <p aria-live="polite" className="text-[13px] text-slate-ink">
            {list.length} {list.length === 1 ? "story" : "stories"}
            {trimmed ? ` for “${query.trim()}”` : ""}
          </p>
        </div>

        {shown.length > 0 ? (
          <div className="flex flex-col gap-8 pt-8">
            {shown.map((story) => (
              <article key={story.slug} className="border-t border-line pt-8 first:border-t-0 first:pt-0">
                <StoryCard story={story} variant="wide" headingLevel={3} />
              </article>
            ))}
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
        ) : shown.length > 0 && list.length > PAGE ? (
          <p className="mt-12 text-center text-[13px] text-slate-ink">You have reached the end of the list.</p>
        ) : null}
      </section>
    </div>
  );
}

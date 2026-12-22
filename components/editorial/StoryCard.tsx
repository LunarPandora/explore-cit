import Link from "next/link";
import { storyHref } from "@/data/editorial";
import type { Story } from "@/data/editorial";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { StoryCover, StoryCredits, StoryKicker, StoryMeta } from "./StoryBits";

/* Four editorial shapes. Each one presents a story as a headline first,
   with its credits below the text. */
export function StoryCard({
  story,
  variant = "text",
  tone = "light",
  headingLevel = 3,
}: {
  story: Story;
  variant?: "photo" | "text" | "wide" | "compact";
  tone?: "light" | "dark";
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const href = storyHref(story);
  const dark = tone === "dark";

  if (variant === "compact") {
    return (
      <article className={`flex items-start gap-4 border-t pt-4 ${dark ? "border-white/12" : "border-line"}`}>
        <div className="min-w-0 flex-1">
          <Heading
            className={`text-[17px] font-bold leading-snug tracking-[-0.015em] ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            <Link href={href} className="rounded-md transition-colors hover:text-maroon">
              {story.title}
            </Link>
          </Heading>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <StoryKicker story={story} tone={tone} />
            <StoryMeta story={story} tone={tone} showAuthor={false} />
          </div>
        </div>
        <Link
          href={href}
          aria-label={`Read ${story.title}`}
          className={`mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
            dark
              ? "border-white/20 text-white hover:border-gold hover:bg-gold hover:text-maroon-ink"
              : "border-ink/15 text-ink hover:border-maroon hover:bg-maroon hover:text-white"
          }`}
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </article>
    );
  }

  if (variant === "text") {
    return (
      <article className={`group ${dark ? "text-white" : "text-ink"}`}>
        <Heading className="text-[clamp(22px,2.1vw,30px)] font-bold leading-[1.08] tracking-[-0.03em]">
          <Link href={href} className="transition-colors hover:text-maroon">
            {story.title}
          </Link>
        </Heading>
        <p className={`mt-3 text-[15px] leading-[1.65] ${dark ? "text-white/70" : "text-slate-ink"}`}>
          {story.excerpt}
        </p>
        <StoryCredits story={story} tone={tone} className="mt-4" />
        <Link
          href={href}
          className={`mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-colors ${
            dark ? "text-gold hover:text-white" : "text-maroon hover:text-ink"
          }`}
        >
          Read the story <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </article>
    );
  }

  if (variant === "wide") {
    return (
      <article className="grid items-center gap-x-8 gap-y-5 sm:grid-cols-12">
        <Link
          href={href}
          aria-hidden="true"
          tabIndex={-1}
          className="block overflow-hidden rounded-[clamp(18px,2vw,28px)] sm:col-span-5"
        >
          <StoryCover
            visual={story.visual}
            className="aspect-[16/11] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
            sizes="(min-width: 768px) 34vw, 100vw"
          />
        </Link>
        <div className="min-w-0 sm:col-span-7">
          <Heading className="text-[clamp(24px,2.5vw,36px)] font-bold leading-[1.06] tracking-[-0.03em]">
            <Link href={href} className={`transition-colors hover:text-maroon ${dark ? "text-white" : "text-ink"}`}>
              {story.title}
            </Link>
          </Heading>
          <p className={`mt-3 max-w-[58ch] text-[15.5px] leading-[1.65] ${dark ? "text-white/70" : "text-slate-ink"}`}>
            {story.excerpt}
          </p>
          <StoryCredits story={story} tone={tone} className="mt-4">
            {story.series && story.format !== "Full article" ? (
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${
                  dark ? "border-white/25 text-white/75" : "border-ink/15 text-slate-ink"
                }`}
              >
                {story.format}
              </span>
            ) : null}
          </StoryCredits>
        </div>
      </article>
    );
  }

  /* Default "photo": a top image with a compact block of text below. */
  return (
    <article className={`group flex h-full flex-col ${dark ? "text-white" : "text-ink"}`}>
      <Link
        href={href}
        aria-hidden="true"
        tabIndex={-1}
        className="block overflow-hidden rounded-[clamp(18px,2vw,28px)]"
      >
        <StoryCover
          visual={story.visual}
          className="aspect-[16/10] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          sizes="(min-width: 1024px) 44vw, 100vw"
        />
      </Link>
      <Heading className="mt-4 text-[clamp(21px,2vw,28px)] font-bold leading-[1.1] tracking-[-0.03em]">
        <Link href={href} className="transition-colors hover:text-maroon">
          {story.title}
        </Link>
      </Heading>
      <p className={`mt-2.5 text-[15px] leading-[1.6] ${dark ? "text-white/70" : "text-slate-ink"}`}>
        {story.excerpt}
      </p>
      <StoryCredits story={story} tone={tone} className="mt-auto pt-4" />
    </article>
  );
}

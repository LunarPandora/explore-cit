import Image from "next/image";
import { formatDate, initiativeById, readingLabel } from "@/data/editorial";
import type { Story, StoryTone, StoryVisual, Verdict } from "@/data/editorial";

const verdictStyles: Record<Verdict, string> = {
  Myth: "bg-maroon text-white",
  True: "bg-navy text-white",
  "Partly true": "bg-gold text-maroon-ink",
  Misleading: "bg-[#efe7d6] text-maroon-ink",
  "Context-dependent": "bg-ink text-white",
};

export function VerdictPill({
  verdict,
  className = "",
}: {
  verdict: Verdict;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/25 px-3 py-1 text-[12px] font-semibold ${verdictStyles[verdict]} ${className}`}
    >
      {verdict}
    </span>
  );
}

/* Story credits sit below the headline, never above it. */
export function StoryKicker({
  story,
  tone = "light",
  className = "",
}: {
  story: Story;
  tone?: "light" | "dark";
  className?: string;
}) {
  const info = initiativeById(story.initiative);
  const secondary = story.series ?? story.format;

  return (
    <span
      className={`inline-flex flex-wrap items-baseline gap-x-1.5 text-[13px] leading-snug ${
        tone === "dark" ? "text-white/75" : "text-slate-ink"
      } ${className}`}
    >
      <span className={`font-semibold ${tone === "dark" ? "text-white" : "text-ink"}`}>{info.name}</span>
      <span aria-hidden="true" className="opacity-50">·</span>
      <span>{secondary}</span>
    </span>
  );
}

export function StoryMeta({
  story,
  tone = "light",
  showAuthor = true,
  className = "",
}: {
  story: Story;
  tone?: "light" | "dark";
  showAuthor?: boolean;
  className?: string;
}) {
  const base = tone === "dark" ? "text-white/75" : "text-slate-ink";
  const quiet = tone === "dark" ? "text-white/55" : "text-slate-ink/75";

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[12.5px] leading-snug ${base} ${className}`}>
      <time dateTime={story.publishedAt}>{formatDate(story.publishedAt, "short")}</time>
      <span aria-hidden="true" className="opacity-50">·</span>
      <span>{readingLabel(story.readingMinutes)}</span>
      {showAuthor ? (
        <>
          <span aria-hidden="true" className="opacity-50">·</span>
          <span>
            {story.author} <span className={quiet}>(illustrative)</span>
          </span>
        </>
      ) : null}
    </span>
  );
}

export function StoryCredits({
  story,
  tone = "light",
  showAuthor = true,
  className = "",
  children,
}: {
  story: Story;
  tone?: "light" | "dark";
  showAuthor?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      <StoryKicker story={story} tone={tone} />
      <StoryMeta story={story} tone={tone} showAuthor={showAuthor} />
      {story.verdict ? <VerdictPill verdict={story.verdict} /> : null}
      {children}
    </div>
  );
}

const toneStyles: Record<StoryTone, { bg: string }> = {
  maroon: { bg: "bg-maroon text-white" },
  ink: { bg: "bg-[#15161a] text-white" },
  navy: { bg: "bg-navy text-white" },
  gold: { bg: "bg-gold text-maroon-ink" },
  paper2: { bg: "bg-paper-2 text-maroon-ink" },
};

export function TypographicCover({
  display,
  tone,
  className = "",
}: {
  display: string;
  tone: StoryTone;
  className?: string;
}) {
  const big = display.length <= 4;
  const medium = display.length <= 9;
  /* Size the word by the cover width so it fits every aspect ratio. */
  const fontSize = big
    ? "clamp(38px, 23cqw, 168px)"
    : medium
      ? "clamp(28px, 16.5cqw, 100px)"
      : "clamp(24px, 12cqw, 72px)";
  const style = toneStyles[tone];

  return (
    <div
      style={{ containerType: "inline-size" }}
      className={`relative isolate flex flex-col justify-between overflow-hidden rounded-[clamp(18px,2vw,28px)] p-[clamp(18px,2.4vw,32px)] ${style.bg} ${className}`}
    >
      <span
        className="mt-auto block font-black leading-[0.9] tracking-[-0.05em]"
        style={{ fontSize }}
      >
        {display}
      </span>
      <span className="mt-4 flex items-center justify-between gap-3 text-[11.5px] font-semibold opacity-70">
        <span>Explore Calvin</span>
        <span>Illustration</span>
      </span>
    </div>
  );
}

export function StoryCover({
  visual,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  visual: StoryVisual;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (visual.kind === "type") {
    return (
      <TypographicCover
        display={visual.display}
        tone={visual.tone}
        className={className}
      />
    );
  }

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[clamp(18px,2vw,28px)] bg-paper-2 ${className}`}
    >
      <Image
        src={visual.src}
        alt={visual.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

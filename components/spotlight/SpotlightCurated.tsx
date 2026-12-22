import Link from "next/link";
import { storyHref, type Spotlight, type SpotlightEntry } from "@/data/editorial";
import { ArrowRight } from "@/components/ui/Icons";
import { StoryCredits } from "@/components/editorial/StoryBits";
import { SpotlightCover } from "./SpotlightBits";

function ctaFor(entry: SpotlightEntry) {
  if (entry.cta) return entry.cta;
  if (entry.story.format === "Challenge") return "Take the challenge";
  if (entry.story.preview) return "Read the preview";
  return "Read the story";
}

function ReadMore({
  entry,
  tone = "light",
  className = "",
}: {
  entry: SpotlightEntry;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={storyHref(entry.story)}
      className={`group/link inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-colors ${
        tone === "dark" ? "text-gold hover:text-white" : "text-maroon hover:text-ink"
      } ${className}`}
    >
      {ctaFor(entry)}
      <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  );
}

function SolidityButton({ entry }: { entry: SpotlightEntry }) {
  return (
    <Link
      href={storyHref(entry.story)}
      className="group/link inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-[13.5px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
    >
      {ctaFor(entry)}
      <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  );
}

function StandardCard({ entry }: { entry: SpotlightEntry }) {
  const { story } = entry;
  const href = storyHref(story);
  return (
    <article
      id={`entry-${story.slug}`}
      className="group flex h-full scroll-mt-28 flex-col lg:col-span-6"
    >
      <Link
        href={href}
        aria-hidden="true"
        tabIndex={-1}
        className="block overflow-hidden rounded-[24px]"
      >
        <SpotlightCover
          visual={story.visual}
          className="aspect-[16/10] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          sizes="(min-width: 1024px) 48vw, 100vw"
        />
      </Link>
      <h3 className="mt-4 text-[clamp(22px,2vw,28px)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
        <Link href={href} className="transition-colors hover:text-maroon">
          {story.title}
        </Link>
      </h3>
      <p className="mt-2.5 text-[16px] font-light leading-[1.55] text-ink/80">{entry.note}</p>
      <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-ink">{story.excerpt}</p>
      <StoryCredits story={story} showAuthor={false} className="mt-3.5" />
      <ReadMore entry={entry} className="mt-auto pt-4" />
    </article>
  );
}

function SpotlightEntryCard({ entry, index }: { entry: SpotlightEntry; index: number }) {
  const { story } = entry;
  const href = storyHref(story);
  const num = String(index + 1).padStart(2, "0");

  /* 01 — Lead: large cover beside the opening argument. */
  if (index === 0) {
    return (
      <article id={`entry-${story.slug}`} className="scroll-mt-28 lg:col-span-12">
        <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-12">
          <Link
            href={href}
            aria-hidden="true"
            tabIndex={-1}
            className="group block overflow-hidden rounded-[clamp(24px,2.8vw,38px)] lg:col-span-7"
          >
            <SpotlightCover
              visual={story.visual}
              className="aspect-[16/10] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </Link>
          <div className="min-w-0 lg:col-span-5">
            <h3 className="text-[clamp(30px,3.2vw,48px)] font-black leading-[1] tracking-[-0.04em] text-ink">
              <Link href={href} className="transition-colors hover:text-maroon">
                {story.title}
              </Link>
            </h3>
            <p className="mt-3 text-[17px] font-light leading-[1.55] tracking-[-0.01em] text-ink/80">
              {entry.note}
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-slate-ink">{story.excerpt}</p>
            <StoryCredits story={story} showAuthor={false} className="mt-4" />
            <Link
              href={href}
              className="group/link mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-maroon px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
            >
              {ctaFor(entry)}
              <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  /* 02 — Companion essay: cover on the right. */
  if (index === 1) {
    return (
      <article
        id={`entry-${story.slug}`}
        className="scroll-mt-28 border-t border-ink/10 pt-8 lg:col-span-12"
      >
        <div className="grid items-center gap-x-10 gap-y-5 lg:grid-cols-12">
          <Link
            href={href}
            aria-hidden="true"
            tabIndex={-1}
            className="group block overflow-hidden rounded-[clamp(22px,2.4vw,32px)] lg:col-span-5 lg:col-start-8 lg:row-start-1"
          >
            <SpotlightCover
              visual={story.visual}
              className="aspect-[16/11] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </Link>
          <div className="min-w-0 lg:col-span-7 lg:row-start-1">
            <h3 className="text-[clamp(26px,2.6vw,38px)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              <Link href={href} className="transition-colors hover:text-maroon">
                {story.title}
              </Link>
            </h3>
            <p className="mt-2.5 max-w-[54ch] text-[16.5px] font-light leading-[1.55] text-ink/80">
              {entry.note}
            </p>
            <p className="mt-2 max-w-[58ch] text-[14.5px] leading-[1.68] text-slate-ink">
              {story.excerpt}
            </p>
            <StoryCredits story={story} showAuthor={false} className="mt-3.5" />
            <ReadMore entry={entry} className="mt-4" />
          </div>
        </div>
      </article>
    );
  }

  /* 03 — White reading card: cover on the left. */
  if (index === 2) {
    return (
      <article
        id={`entry-${story.slug}`}
        className="scroll-mt-28 rounded-[clamp(24px,2.8vw,36px)] border border-line bg-white/70 p-5 sm:p-7 lg:col-span-12"
      >
        <div className="grid items-center gap-x-10 gap-y-5 lg:grid-cols-12">
          <Link
            href={href}
            aria-hidden="true"
            tabIndex={-1}
            className="group block overflow-hidden rounded-[clamp(20px,2.2vw,28px)] lg:col-span-5"
          >
            <SpotlightCover
              visual={story.visual}
              className="aspect-[4/3] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
              sizes="(min-width: 1024px) 36vw, 100vw"
            />
          </Link>
          <div className="min-w-0 lg:col-span-6 lg:col-start-7">
            <h3 className="text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
              <Link href={href} className="transition-colors hover:text-maroon">
                {story.title}
              </Link>
            </h3>
            <p className="mt-2.5 text-[16px] font-light leading-[1.55] text-ink/80">{entry.note}</p>
            <p className="mt-2 text-[14.5px] leading-[1.68] text-slate-ink">{story.excerpt}</p>
            <StoryCredits story={story} showAuthor={false} className="mt-3.5" />
            <ReadMore entry={entry} className="mt-4" />
          </div>
        </div>
      </article>
    );
  }

  /* 04 — Deep maroon panel with an editorial pull line. */
  if (index === 3) {
    return (
      <article
        id={`entry-${story.slug}`}
        className="flex h-full scroll-mt-28 flex-col rounded-[clamp(24px,2.8vw,36px)] bg-maroon-deep p-6 text-white sm:p-8 lg:col-span-7"
      >
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden="true"
            className="text-[clamp(42px,4.6vw,68px)] font-black leading-none tracking-[-0.05em] text-gold/80"
          >
            {num}
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-white/85">
            {story.format}
          </span>
        </div>
        <h3 className="mt-4 text-[clamp(26px,2.6vw,38px)] font-bold leading-[1.06] tracking-[-0.03em]">
          <Link href={href} className="transition-colors hover:text-gold">
            {story.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[16.5px] font-light leading-[1.55] text-white/85">{entry.note}</p>
        {entry.pull ? (
          <p className="mt-4 border-l-2 border-gold pl-4 text-[17px] font-light leading-[1.5] text-white/90">
            &ldquo;{entry.pull}&rdquo;
          </p>
        ) : null}
        <p className="mt-3 text-[14.5px] leading-[1.68] text-white/65">{story.excerpt}</p>
        <StoryCredits story={story} tone="dark" showAuthor={false} className="mt-4" />
        <div className="mt-auto pt-6">
          <SolidityButton entry={entry} />
        </div>
      </article>
    );
  }

  /* 05 — White guidance panel with the format tag. */
  if (index === 4) {
    return (
      <article
        id={`entry-${story.slug}`}
        className="flex h-full scroll-mt-28 flex-col rounded-[clamp(24px,2.8vw,36px)] border border-line bg-white p-6 sm:p-8 lg:col-span-5"
      >
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden="true"
            className="text-[clamp(42px,4.6vw,68px)] font-black leading-none tracking-[-0.05em] text-maroon/20"
          >
            {num}
          </span>
          <span className="rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-slate-ink">
            {story.format}
          </span>
        </div>
        <h3 className="mt-4 text-[clamp(24px,2.2vw,32px)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
          <Link href={href} className="transition-colors hover:text-maroon">
            {story.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[16px] font-light leading-[1.55] text-ink/80">{entry.note}</p>
        <p className="mt-2.5 text-[14.5px] leading-[1.68] text-slate-ink">{story.excerpt}</p>
        <StoryCredits story={story} showAuthor={false} className="mt-4" />
        <ReadMore entry={entry} className="mt-auto pt-5" />
      </article>
    );
  }

  /* 06 — Dark closing panel with the typographic illustration. */
  if (index === 5) {
    return (
      <article
        id={`entry-${story.slug}`}
        className="scroll-mt-28 rounded-[clamp(24px,2.8vw,38px)] bg-[#15161a] p-6 text-white sm:p-9 lg:col-span-12"
      >
        <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h3 className="text-[clamp(28px,3vw,44px)] font-black leading-[1.03] tracking-[-0.04em]">
              <Link href={href} className="transition-colors hover:text-gold">
                {story.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-[52ch] text-[17px] font-light leading-[1.55] text-white/85">
              {entry.note}
            </p>
            <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.7] text-white/65">
              {story.excerpt}
            </p>
            <StoryCredits story={story} tone="dark" showAuthor={false} className="mt-4" />
            <div className="mt-6">
              <SolidityButton entry={entry} />
            </div>
          </div>
          <div className="lg:col-span-5">
            {story.visual.kind === "type" ? (
              <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="font-black italic leading-[0.9] tracking-[-0.05em] text-[clamp(54px,6.4vw,96px)] text-gold">
                  {story.visual.display}
                </p>
                <p className="mt-5 text-[12px] font-semibold text-white/45">
                  Explore Calvin · Illustration
                </p>
              </div>
            ) : (
              <SpotlightCover
                visual={story.visual}
                className="aspect-[16/10] w-full rounded-[24px]"
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
            )}
          </div>
        </div>
      </article>
    );
  }

  return <StandardCard entry={entry} />;
}

export function SpotlightCurated({ spotlight }: { spotlight: Spotlight }) {
  const initiatives = new Set(spotlight.entries.map((entry) => entry.story.initiative)).size;

  return (
    <section
      id="curated"
      aria-labelledby="spotlight-curated-title"
      className="scroll-mt-24 bg-paper-2 py-[clamp(56px,6vw,96px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2
            id="spotlight-curated-title"
            className="max-w-[15ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Curated stories
          </h2>
          <p className="max-w-[48ch] text-[15px] leading-[1.7] text-slate-ink">
            {spotlight.entries.length} entries, arranged by the editors and drawn from {initiatives}{" "}
            {initiatives === 1 ? "initiative" : "initiatives"}. Each entry is an existing story; the Spotlight points to it rather
            than repeating it.
          </p>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-12">
          {spotlight.entries.map((entry, index) => (
            <SpotlightEntryCard key={entry.story.slug} entry={entry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

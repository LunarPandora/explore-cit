import Link from "next/link";
import type { Story, StoryBlock } from "@/data/editorial";
import { ArrowUpRight } from "@/components/ui/Icons";
import { VerdictPill } from "./StoryBits";
import { ChallengePreview } from "./ChallengePreview";

function renderBlock(block: StoryBlock, index: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={index} className="text-[clamp(17px,1.35vw,19.5px)] leading-[1.8] text-ink/85">
          {block.text}
        </p>
      );

    case "heading":
      return (
        <h2
          key={index}
          id={block.id}
          className="mt-4 scroll-mt-32 text-[clamp(27px,2.7vw,38px)] font-bold leading-[1.12] tracking-[-0.03em] text-ink"
        >
          {block.text}
        </h2>
      );

    case "callout":
      return (
        <aside
          key={index}
          className="rounded-[26px] bg-paper-2 p-6 sm:p-8"
        >
          <h3 className="text-[clamp(19px,1.7vw,24px)] font-bold leading-snug tracking-[-0.02em] text-ink">
            {block.title}
          </h3>
          <p className="mt-3 text-[clamp(17px,1.45vw,21px)] leading-[1.65] text-ink/85">{block.text}</p>
        </aside>
      );

    case "list":
      return (
        <div key={index}>
          {block.title ? (
            <p className="text-[15px] font-semibold text-ink">{block.title}</p>
          ) : null}
          <ul className={`flex flex-col gap-3.5 ${block.title ? "mt-4" : ""}`}>
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
                    block.ordered
                      ? "bg-maroon text-white"
                      : "bg-paper-2 text-maroon"
                  }`}
                >
                  {block.ordered ? String(i + 1).padStart(2, "0") : "•"}
                </span>
                <span className="min-w-0 text-[clamp(16px,1.25vw,18.5px)] leading-[1.7] text-ink/85">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "facts":
      return (
        <figure
          key={index}
          className="rounded-[26px] border border-line bg-white p-6 shadow-[0_24px_60px_-46px_rgba(23,24,28,0.4)] sm:p-8"
        >
          <h3 className="text-[clamp(18px,1.6vw,22px)] font-bold leading-snug tracking-[-0.02em] text-ink">
            {block.title}
          </h3>
          <dl className="mt-5 grid gap-6 sm:grid-cols-3">
            {block.items.map((item) => (
              <div key={item.label} className="border-t border-line pt-4">
                <dd
                  className={`font-black leading-[1.08] tracking-[-0.035em] text-maroon ${
                    item.value.length > 12
                      ? "text-[clamp(20px,1.9vw,28px)]"
                      : "text-[clamp(24px,2.5vw,36px)]"
                  }`}
                >
                  {item.value}
                </dd>
                <dt className="mt-2 text-[11px] font-semibold leading-snug text-slate-ink">
                  {item.label}
                </dt>
              </div>
            ))}
          </dl>
          {block.note ? (
            <figcaption className="mt-6 border-t border-line pt-3 text-[12.5px] leading-relaxed text-slate-ink">
              {block.note}
            </figcaption>
          ) : null}
        </figure>
      );

    case "verdict":
      return (
        <aside
          key={index}
          className="relative isolate overflow-hidden rounded-[28px] bg-maroon p-7 text-white sm:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 size-64 rounded-full border border-white/10"
          />
          <VerdictPill verdict={block.verdict} />
          <h3 className="mt-4 text-[clamp(26px,2.8vw,38px)] font-black leading-[1.05] tracking-[-0.035em]">
            {block.title}
          </h3>
          <p className="mt-3 max-w-[58ch] text-[clamp(16px,1.35vw,19px)] leading-[1.7] text-white/85">
            {block.text}
          </p>
        </aside>
      );

    case "preview":
      return (
        <aside
          key={index}
          className="rounded-[28px] border border-dashed border-ink/20 bg-paper-2/70 p-6 sm:p-8"
        >
          <span className="inline-flex items-center rounded-full bg-gold px-3 py-1 text-[12px] font-semibold text-maroon-ink">
            {block.label}
          </span>
          <p className="mt-4 text-[clamp(16.5px,1.35vw,19px)] leading-[1.75] text-ink/80">{block.text}</p>
          <p className="mt-6 text-[14.5px] font-semibold text-ink">
            Planned sections in the full article
          </p>
          <ol className="mt-3 flex flex-col gap-2.5">
            {block.planned.map((item, i) => (
              <li key={item} className="flex gap-3 text-[15.5px] leading-[1.6] text-ink/85">
                <span className="w-6 shrink-0 text-[12px] font-bold text-maroon">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </aside>
      );

    case "challenge":
      return <ChallengePreview key={index} />;

    case "links":
      return (
        <div key={index} className="rounded-[26px] border border-line bg-white p-6 sm:p-8">
          <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink">{block.title}</h3>
          <ul className="mt-2">
            {block.items.map((item) => {
              const inner = (
                <>
                  <span className="min-w-0">
                    <span className="block text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-maroon">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-slate-ink">
                      {item.note}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                </>
              );
              return (
                <li key={item.href} className="border-t border-line first:border-t-0">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group -mx-3 flex items-start justify-between gap-4 rounded-2xl px-3 py-3.5 transition-colors hover:bg-paper"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="group -mx-3 flex items-start justify-between gap-4 rounded-2xl px-3 py-3.5 transition-colors hover:bg-paper"
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      );
  }
}

export function StoryBody({ story }: { story: Story }) {
  return (
    <>
      <div className="flex flex-col gap-7">
        {story.claim ? (
          <figure className="relative overflow-hidden rounded-[26px] border border-line bg-white p-6 shadow-[0_24px_60px_-46px_rgba(23,24,28,0.4)] sm:p-8">
            <blockquote className="text-[clamp(21px,2vw,28px)] font-medium leading-[1.35] tracking-[-0.02em] text-ink">
              &ldquo;{story.claim}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-[13px] text-slate-ink">
              The claim under review
            </figcaption>
          </figure>
        ) : null}
        {story.body.map((block, index) => renderBlock(block, index))}
      </div>

      {story.editorialNote ? (
        <aside aria-label="Editorial note" className="mt-10 rounded-[22px] border-l-2 border-gold bg-white/70 p-5 sm:p-6">
          <p className="text-[14.5px] leading-[1.7] text-slate-ink">
            <span className="font-semibold text-ink">Editorial note.</span> {story.editorialNote}
          </p>
        </aside>
      ) : null}
    </>
  );
}

function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function StoryReferences({ story }: { story: Story }) {
  if (story.references.length === 0) return null;
  const title = story.preview ? "Sources this preview draws on" : "References and sources";

  return (
    <section aria-labelledby="references-title" className="mt-12 border-t border-line pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="references-title" className="text-[clamp(23px,2.1vw,30px)] font-bold leading-tight tracking-[-0.03em] text-ink">
          {title}
        </h2>
        <span className="text-[12px] font-medium text-slate-ink">
          {story.references.length} {story.references.length === 1 ? "source" : "sources"}
        </span>
      </div>
      <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-slate-ink">
        Links open external websites. Claims in this article were checked against these sources at the time of writing.
      </p>
      <ol className="mt-5 flex flex-col gap-4">
        {story.references.map((ref, i) => (
          <li key={ref.url} className="flex gap-4 border-t border-line pt-4 first:border-t-0 first:pt-0">
            <span className="w-6 shrink-0 text-[13px] font-bold text-maroon">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <a
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="break-words text-[15.5px] font-semibold leading-snug text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-maroon hover:decoration-maroon"
              >
                {ref.title}
              </a>
              <p className="mt-1 break-words text-[12.5px] leading-snug text-slate-ink">
                {ref.source} · {domainOf(ref.url)}
              </p>
              {ref.note ? (
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-ink">{ref.note}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

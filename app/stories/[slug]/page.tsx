import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { StoryBody, StoryReferences } from "@/components/editorial/StoryBody";
import { ShareRow } from "@/components/editorial/ShareRow";
import { StoryCard } from "@/components/editorial/StoryCard";
import {
  StoryCover,
  StoryCredits,
  VerdictPill,
} from "@/components/editorial/StoryBits";
import {
  formatDate,
  getStory,
  initiativeById,
  initiativeHref,
  readingLabel,
  relatedStories,
  stories,
} from "@/data/editorial";

/* Story pages read the slug from local static data. Blocking on it is fine. */
export const instant = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return { title: "Story not found | Explore Calvin" };
  return {
    title: `${story.title} | Explore Calvin`,
    description: story.excerpt,
  };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const info = initiativeById(story.initiative);
  const hubHref = initiativeHref(story.initiative);
  const seriesHref = story.seriesSlug ? `${hubHref}/${story.seriesSlug}` : null;
  const headings = story.body.flatMap((block) =>
    block.type === "heading" ? [{ id: block.id, text: block.text }] : [],
  );
  const related = relatedStories(story, 3);
  const initials = story.author
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  const crumbs: { label: string; href: string }[] = [
    { label: "Home", href: "/" },
    { label: "Discover", href: "/stories" },
    { label: info.name, href: hubHref },
  ];
  if (story.series && seriesHref) crumbs.push({ label: story.series, href: seriesHref });

  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[14px] focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Header />

      <main id="main">
        <article>
          <header className="shell pt-[clamp(106px,10vw,140px)]">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-slate-ink">
                {crumbs.map((crumb) => (
                  <li key={crumb.href} className="flex items-center gap-2">
                    <Link
                      href={crumb.href}
                      className="underline-offset-4 transition-colors hover:text-maroon hover:underline"
                    >
                      {crumb.label}
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                  </li>
                ))}
                <li aria-current="page" className="max-w-[28ch] truncate font-medium text-ink sm:max-w-none">
                  {story.title}
                </li>
              </ol>
            </nav>

            <h1 className="mt-8 max-w-[19ch] text-[clamp(38px,5.6vw,84px)] font-black leading-[0.97] tracking-[-0.045em] text-ink">
              {story.title}
            </h1>
            <p className="mt-5 max-w-[56ch] text-[clamp(18px,1.8vw,24px)] font-light leading-[1.45] tracking-[-0.01em] text-slate-ink">
              {story.subtitle}
            </p>

            <StoryCredits story={story} className="mt-6">
              <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                {story.format}
              </span>
              <span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                Sample content
              </span>
            </StoryCredits>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-maroon text-[14px] font-bold text-white"
                >
                  {initials}
                </span>
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-ink">
                    {story.author}
                    <span className="rounded-full border border-ink/15 px-2 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                      Illustrative author
                    </span>
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12.5px] text-slate-ink">
                    <time dateTime={story.publishedAt}>{formatDate(story.publishedAt)}</time>
                    <span aria-hidden="true" className="opacity-50">·</span>
                    <span>{readingLabel(story.readingMinutes)}</span>
                  </p>
                </div>
              </div>
            </div>
          </header>

          <div className="shell mt-10">
            <div className="overflow-hidden rounded-[clamp(22px,2.8vw,38px)] shadow-[0_36px_80px_-52px_rgba(23,24,28,0.5)]">
              <StoryCover
                visual={story.visual}
                priority
                className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[16/6.6]"
                sizes="(min-width: 1360px) 1224px, 100vw"
              />
            </div>
          </div>

          {story.preview ? (
            <div className="shell mt-8">
              <div className="flex flex-col gap-4 rounded-[24px] border border-gold/60 bg-gold/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <p className="max-w-[66ch] text-[14px] leading-[1.7] text-ink">
                  <strong className="font-semibold">Preview article.</strong> {story.preview.note}
                </p>
                <Link
                  href={seriesHref ?? hubHref}
                  className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-maroon px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
                >
                  {seriesHref ? "Explore the series" : `Visit ${info.name}`}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ) : null}

          <div className="shell mt-12 lg:mt-16">
            <div className="mx-auto grid max-w-[1060px] items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_250px]">
              <div className="min-w-0">
                <StoryBody story={story} />
                <StoryReferences story={story} />
              </div>

              <aside className="hidden lg:block lg:sticky lg:top-28">
                {headings.length > 0 ? (
                  <nav
                    aria-label="In this article"
                    className="rounded-[24px] border border-line bg-white/65 p-5"
                  >
                    <h2 className="text-[15px] font-semibold text-ink">In this article</h2>
                    <ol className="mt-3 flex flex-col gap-2.5">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="block text-[13.5px] leading-snug text-ink/80 transition-colors hover:text-maroon"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                ) : null}

                {story.verdict ? (
                  <div className="mt-4 rounded-[24px] bg-maroon p-5 text-white">
                    <h2 className="text-[15px] font-semibold text-white">Verdict</h2>
                    <div className="mt-2">
                      <VerdictPill verdict={story.verdict} />
                    </div>
                  </div>
                ) : null}

                {story.series && seriesHref ? (
                  <Link
                    href={seriesHref}
                    className="mt-4 block rounded-[24px] border border-line bg-white/65 p-5 transition-colors hover:border-maroon"
                  >
                    <h2 className="text-[15px] font-semibold text-ink">Series</h2>
                    <p className="mt-1.5 text-[15px] font-semibold leading-snug text-ink">{story.series}</p>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-maroon">
                      View the series <ArrowUpRight className="size-3.5" />
                    </span>
                  </Link>
                ) : null}
              </aside>
            </div>
          </div>

          <div className="shell mt-14">
            <div className="mx-auto max-w-[1060px]">
              <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
                <ShareRow title={story.title} />
                <Link
                  href="/stories"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-maroon px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
                >
                  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                  Back to Discover
                </Link>
              </div>

              <div className="mt-8 rounded-[26px] bg-paper-2 p-6 sm:p-7">
                <p className="max-w-[78ch] text-[14px] leading-[1.75] text-slate-ink">
                  <strong className="font-semibold text-ink">{story.author}</strong> is an illustrative
                  author created for the Explore Calvin editorial mockup. This article is sample
                  content written to demonstrate the publication&apos;s design and reading experience.
                  It is not verified institutional reporting.
                </p>
              </div>
            </div>
          </div>
        </article>

        <section
          aria-labelledby="related-title"
          className="mt-[clamp(56px,7vw,96px)] bg-paper-2 py-[clamp(56px,6vw,88px)]"
        >
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <h2
                id="related-title"
                className="text-[clamp(30px,3.6vw,50px)] font-black leading-[0.98] tracking-[-0.04em] text-ink"
              >
                Related stories
              </h2>
              <Link
                href={seriesHref ?? hubHref}
                className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
              >
                More from {info.name}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-9 grid gap-x-10 gap-y-10 md:grid-cols-3">
              {related.map((other) => (
                <div key={other.slug} className="border-t border-ink/10 pt-6">
                  <StoryCard story={other} variant="text" headingLevel={3} />
                </div>
              ))}
            </div>

            <nav
              aria-label="Return to Discover"
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/10 pt-6"
            >
              <Link
                href="/stories"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-maroon transition-colors hover:text-ink"
              >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                Return to Discover
              </Link>
              <Link
                href={hubHref}
                className="text-[14px] font-medium text-ink/80 transition-colors hover:text-maroon"
              >
                {info.name} home
              </Link>
              <span className="text-[13px] text-slate-ink">
                {related.length} more {related.length === 1 ? "story" : "stories"} above
              </span>
            </nav>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

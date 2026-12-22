import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ArrowDown, ArrowLeft } from "@/components/ui/Icons";
import {
  SpotlightCover,
  SpotlightFormatPill,
  SpotlightSignature,
  SpotlightStatusPill,
} from "@/components/spotlight/SpotlightBits";
import { SpotlightCurated } from "@/components/spotlight/SpotlightCurated";
import { SpotlightFurther, SpotlightPrevious } from "@/components/spotlight/SpotlightFurther";
import { getSpotlight, initiativeById, spotlights } from "@/data/editorial";

/* Spotlight pages read the slug from local static data. Blocking on it is fine. */
export const instant = false;

export function generateStaticParams() {
  return spotlights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spotlight = getSpotlight(slug);
  if (!spotlight) return { title: "Spotlight not found | Explore Calvin" };
  return {
    title: `${spotlight.title} | Explore Spotlight | Explore Calvin`,
    description: spotlight.dek,
  };
}

export default async function SpotlightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spotlight = getSpotlight(slug);
  if (!spotlight) notFound();

  const lead = spotlight.titleLead;
  const rest = spotlight.title.slice(lead.length).trim();
  const initiatives = new Set(spotlight.entries.map((entry) => entry.story.initiative)).size;
  const minutes = spotlight.entries.reduce(
    (total, entry) => total + entry.story.readingMinutes,
    0,
  );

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
          <header className="relative isolate overflow-hidden bg-paper pb-[clamp(40px,5vw,64px)] pt-[clamp(104px,10vw,140px)]">
            <div className="shell">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-slate-ink">
                  <li className="flex items-center gap-2">
                    <Link
                      href="/"
                      className="underline-offset-4 transition-colors hover:text-maroon hover:underline"
                    >
                      Home
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Link
                      href="/journal"
                      className="underline-offset-4 transition-colors hover:text-maroon hover:underline"
                    >
                      Explore Journal
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Link
                      href="/journal/spotlight"
                      className="underline-offset-4 transition-colors hover:text-maroon hover:underline"
                    >
                      Explore Spotlight
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                  </li>
                  <li
                    aria-current="page"
                    className="max-w-[26ch] truncate font-medium text-ink sm:max-w-none"
                  >
                    {spotlight.title}
                  </li>
                </ol>
              </nav>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-ink/10 pb-5">
                <Link
                  href="/journal/spotlight"
                  aria-label="Explore Spotlight archive"
                  className="inline-block rounded-xl transition-opacity hover:opacity-80"
                >
                  <SpotlightSignature className="text-[clamp(26px,2.8vw,38px)]" />
                </Link>
                <div className="flex flex-wrap items-center gap-2">
                  <SpotlightFormatPill format={spotlight.format} />
                  <SpotlightStatusPill label={spotlight.status} />
                  <span className="text-[12.5px] text-slate-ink">{spotlight.periodLabel}</span>
                </div>
              </div>

              <h1 className="mt-7 max-w-[18ch] text-[clamp(44px,8.2vw,124px)] leading-[0.9] tracking-[-0.052em] text-ink">
                <span className="font-light">{lead}</span>{" "}
                <span className="font-black text-maroon">{rest}</span>
              </h1>

              <div className="mt-7 grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
                <p className="max-w-[30ch] text-[clamp(21px,2.3vw,33px)] font-light leading-[1.3] tracking-[-0.02em] text-ink/85 lg:col-span-7">
                  {spotlight.intro}
                </p>
                <div className="lg:col-span-5">
                  <p className="max-w-[44ch] text-[15px] leading-[1.7] text-slate-ink">
                    {spotlight.dek}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href="#curated"
                      className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
                    >
                      Explore the collection
                      <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
                    </a>
                    <span className="text-[13px] text-slate-ink">
                      {spotlight.entries.length} curated entries · {initiatives}{" "}
                      {initiatives === 1 ? "initiative" : "initiatives"} · {minutes} min of reading
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-[clamp(26px,3vw,44px)] shadow-[0_40px_90px_-56px_rgba(23,24,28,0.55)]">
                <SpotlightCover
                  visual={spotlight.hero}
                  priority
                  className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[16/6.8]"
                  sizes="(min-width: 1360px) 1224px, 100vw"
                />
              </div>
            </div>
          </header>

          <section
            id="introduction"
            aria-labelledby="spotlight-intro-title"
            className="bg-paper py-[clamp(48px,6vw,88px)]"
          >
            <div className="shell">
              <div className="grid gap-x-12 gap-y-9 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2
                    id="spotlight-intro-title"
                    className="text-[clamp(32px,3.6vw,52px)] font-black leading-[0.98] tracking-[-0.04em] text-ink"
                  >
                    {spotlight.editorial.heading}
                  </h2>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-slate-ink">
                    {spotlight.topicLine}
                  </p>

                  <nav
                    aria-label="In this Spotlight"
                    className="mt-6 rounded-[24px] border border-line bg-white/60 p-5"
                  >
                    <p className="text-[14px] font-semibold text-ink">In this Spotlight</p>
                    <ol className="mt-3 border-t border-line">
                      {spotlight.entries.map((entry, index) => (
                        <li key={entry.story.slug} className="border-b border-line">
                          <a
                            href={`#entry-${entry.story.slug}`}
                            className="group flex gap-3 py-2.5"
                          >
                            <span className="w-6 shrink-0 pt-0.5 text-[12px] font-bold text-maroon">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[14px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
                                {entry.story.title}
                              </span>
                              <span className="mt-0.5 block text-[12px] text-slate-ink">
                                {initiativeById(entry.story.initiative).name} · {entry.story.format}
                              </span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>

                <div className="min-w-0 lg:col-span-8">
                  <p className="text-[clamp(21px,2vw,29px)] font-light leading-[1.5] tracking-[-0.015em] text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[clamp(62px,6.4vw,92px)] first-letter:font-black first-letter:leading-[0.78] first-letter:text-maroon">
                    {spotlight.editorial.lead}
                  </p>
                  <div className="mt-6 flex flex-col gap-5">
                    {spotlight.editorial.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className="max-w-[64ch] text-[17px] leading-[1.8] text-ink/80"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <blockquote className="mt-8 border-l-2 border-gold pl-5 text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.35] tracking-[-0.02em] text-ink">
                    &ldquo;{spotlight.editorial.pullQuote}&rdquo;
                  </blockquote>

                  <aside
                    aria-label="About this Spotlight"
                    className="mt-8 rounded-[24px] bg-paper-2 p-5 sm:p-6"
                  >
                    <p className="max-w-[74ch] text-[14px] leading-[1.75] text-slate-ink">
                      <span className="font-semibold text-ink">About this Spotlight.</span>{" "}
                      {spotlight.editorial.note}
                    </p>
                  </aside>
                </div>
              </div>
            </div>
          </section>

          <SpotlightCurated spotlight={spotlight} />
          <SpotlightFurther spotlight={spotlight} />
          <SpotlightPrevious spotlight={spotlight} />

          <div className="shell pb-[clamp(48px,5vw,72px)]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
              <Link
                href="/journal"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-maroon transition-colors hover:text-ink"
              >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                Back to Explore Journal
              </Link>
              <Link
                href="/journal/spotlight"
                className="text-[14px] font-medium text-ink/80 transition-colors hover:text-maroon"
              >
                All spotlights
              </Link>
              <Link
                href="/journal#latest"
                className="text-[14px] font-medium text-ink/80 transition-colors hover:text-maroon"
              >
                Latest publications
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

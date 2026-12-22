import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { SpotlightFeature } from "@/components/spotlight/SpotlightFeature";
import { SpotlightArchiveGrid } from "@/components/spotlight/SpotlightArchive";
import { activeSpotlight, spotlightFormats, spotlightHref, spotlights } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Explore Spotlight | Explore Calvin",
  description:
    "Explore Spotlight is a curated editorial feature from Explore Calvin: one subject, collection or project, explored from several directions. Topic of the Week, Editor's Pick, Deep Dive and Special Feature, archived in one place. An illustrative editorial mockup for Calvin Institute of Technology.",
};

export default function SpotlightIndexPage() {
  const active = activeSpotlight;
  const archive = spotlights.filter((item) => item.slug !== active.slug);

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
        <header className="relative isolate overflow-hidden bg-paper pb-[clamp(36px,4vw,56px)] pt-[clamp(108px,10vw,148px)]">
          <div className="shell">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-ink/10 pb-4 text-[13px] text-slate-ink">
              <p className="font-semibold text-ink">Explore Calvin</p>
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
                <Link href="/journal" className="underline-offset-4 transition-colors hover:text-maroon hover:underline">
                  Explore Journal
                </Link>
                <span aria-hidden="true" className="opacity-40">/</span>
                <span aria-current="page" className="font-medium text-ink">Explore Spotlight</span>
              </nav>
            </div>

            <h1 className="mt-7 text-[clamp(38px,7.6vw,112px)] leading-[0.9] tracking-[-0.05em] text-ink">
              <span className="font-light">Explore</span>{" "}
              <span className="font-black italic text-maroon">Spotlight</span>
            </h1>

            <div className="mt-8 grid items-start gap-x-12 gap-y-7 lg:grid-cols-12">
              <p className="max-w-[30ch] text-[clamp(21px,2.1vw,30px)] font-light leading-[1.35] tracking-[-0.015em] text-ink/85 lg:col-span-7">
                One subject, selected and explored from several directions. A new Spotlight opens on
                a regular schedule, and every past feature stays here.
              </p>
              <div className="lg:col-span-5">
                <p className="max-w-[48ch] text-[14.5px] leading-[1.7] text-slate-ink">
                  <span className="font-semibold text-ink">About Explore Spotlight.</span> Each
                  Spotlight is a collection that points to existing stories from all four
                  initiatives, gives them an order and offers several ways in. All spotlights,
                  articles and bylines here are illustrative sample content for the Explore Calvin
                  design mockup.
                </p>
                <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2">
                  <a
                    href="#now-showing"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/12 bg-white/60 px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
                  >
                    Now showing
                    <ArrowDown className="size-3.5 opacity-60" />
                  </a>
                  <a
                    href="#formats"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/12 bg-white/60 px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
                  >
                    Four formats
                    <ArrowDown className="size-3.5 opacity-60" />
                  </a>
                  <a
                    href="#archive"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/12 bg-white/60 px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
                  >
                    Previous spotlights
                    <ArrowDown className="size-3.5 opacity-60" />
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </header>

        <section
          id="now-showing"
          aria-labelledby="spotlight-now-title"
          className="scroll-mt-24 bg-paper pb-[clamp(48px,5vw,72px)]"
        >
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-ink/10 pt-8">
              <h2
                id="spotlight-now-title"
                className="text-[clamp(28px,3vw,42px)] font-black leading-none tracking-[-0.04em] text-ink"
              >
                Now showing
              </h2>
              <p className="text-[13px] text-slate-ink">
                Shown first on the Explore Journal portal
              </p>
            </div>
            <div className="mt-8">
              <SpotlightFeature spotlight={active} headingId="spotlight-now-feature-title" />
            </div>
          </div>
        </section>

        <section
          id="formats"
          aria-labelledby="spotlight-formats-title"
          className="scroll-mt-24 bg-paper-2 py-[clamp(56px,6vw,96px)]"
        >
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h2
                id="spotlight-formats-title"
                className="max-w-[15ch] text-[clamp(34px,4.4vw,64px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
              >
                Four ways Spotlight works
              </h2>
              <p className="max-w-[48ch] text-[15px] leading-[1.7] text-slate-ink">
                Topic of the Week, Editor&apos;s Pick, Deep Dive and Special Feature are different
                editorial formats within the same Spotlight system. They share one structure, one
                layout and one archive.
              </p>
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {spotlightFormats.map((format) => {
                const example = spotlights.find((item) => item.format === format.name);
                return (
                  <article
                    key={format.name}
                    className="flex h-full flex-col rounded-[26px] border border-line bg-white/70 p-5 sm:p-6"
                  >
                    <h3 className="text-[21px] font-bold leading-tight tracking-[-0.02em] text-ink">
                      {format.name}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-ink">
                      {format.note}
                    </p>
                    {example ? (
                      <Link
                        href={spotlightHref(example)}
                        className="group mt-auto inline-flex items-start gap-1.5 pt-5 text-[13.5px] font-semibold leading-snug text-maroon transition-colors hover:text-ink"
                      >
                        Example: {example.title}
                        <ArrowRight className="mt-0.5 size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="archive"
          aria-labelledby="spotlight-archive-title"
          className="scroll-mt-24 bg-paper py-[clamp(56px,6vw,96px)]"
        >
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-line pt-8">
              <h2
                id="spotlight-archive-title"
                className="text-[clamp(34px,4.2vw,60px)] font-black leading-[0.95] tracking-[-0.045em] text-ink"
              >
                Previous spotlights
              </h2>
              <p className="max-w-[46ch] text-[15px] leading-[1.7] text-slate-ink">
                Three archived features. Each one keeps its original format, period and curated
                collection.
              </p>
            </div>
            <div className="mt-9">
              <SpotlightArchiveGrid items={archive} />
            </div>
          </div>
        </section>

        <section aria-labelledby="spotlight-concept-title" className="bg-paper pb-[clamp(56px,6vw,88px)]">
          <div className="shell">
            <div className="rounded-[clamp(26px,3vw,38px)] bg-paper-2 p-6 sm:p-9">
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <h2
                  id="spotlight-concept-title"
                  className="max-w-[18ch] text-[clamp(26px,2.8vw,40px)] font-black leading-[1] tracking-[-0.035em] text-ink"
                >
                  A collection, not a new article
                </h2>
                <p className="max-w-[46ch] text-[14px] leading-[1.7] text-slate-ink">
                  Design concept for a future Editorial Studio. No CMS, database or publishing
                  workflow is part of this mockup.
                </p>
              </div>
              <div className="mt-6 grid gap-x-8 gap-y-5 border-t border-ink/10 pt-5 md:grid-cols-3">
                <div>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-ink">
                    References, not copies
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.7] text-slate-ink">
                    A Spotlight selects existing stories from all four initiatives. It stores their
                    order and a short editor&apos;s note for each, so story pages stay the single
                    source of content.
                  </p>
                </div>
                <div>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-ink">
                    Four formats, one template
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.7] text-slate-ink">
                    Each Spotlight sets a format, a title, an introduction, a cover and a status.
                    Topic of the Week, Editor&apos;s Pick, Deep Dive and Special Feature all use the
                    same page.
                  </p>
                </div>
                <div>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-ink">
                    Active window, then archive
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.7] text-slate-ink">
                    A Spotlight has a scheduled active period. When that period ends, it moves from
                    the Journal portal to the previous spotlights archive without losing its layout.
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/journal"
                  className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
                >
                  Back to Explore Journal
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

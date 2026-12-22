import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { HubFooterLinks } from "@/components/editorial/InitiativeHub";
import { StoryCover, StoryCredits, StoryMeta, VerdictPill } from "@/components/editorial/StoryBits";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  brainStory,
  storyHref,
  verdictGuide,
  wonderJarSeries,
  wonderJarStories,
} from "@/data/editorial";

export const metadata: Metadata = {
  title: "Wonder Jar — Myth or Not | Explore Calvin",
  description:
    "Six familiar claims, each held up to the light. Explore the Wonder Jar series presentation: what is claimed, what the evidence shows and a fair verdict.",
};

export default function WonderJarPage() {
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
        <header className="relative isolate overflow-hidden bg-paper pb-[clamp(40px,5vw,64px)] pt-[clamp(108px,10vw,146px)]">
          <div className="shell">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-slate-ink">
                <li className="flex items-center gap-2">
                  <Link href="/" className="underline-offset-4 transition-colors hover:text-maroon hover:underline">
                    Home
                  </Link>
                  <span aria-hidden="true" className="opacity-40">/</span>
                </li>
                <li className="flex items-center gap-2">
                  <Link href="/stories" className="underline-offset-4 transition-colors hover:text-maroon hover:underline">
                    Discover
                  </Link>
                  <span aria-hidden="true" className="opacity-40">/</span>
                </li>
                <li className="flex items-center gap-2">
                  <Link href="/wonder-space" className="underline-offset-4 transition-colors hover:text-maroon hover:underline">
                    Wonder Space
                  </Link>
                  <span aria-hidden="true" className="opacity-40">/</span>
                </li>
                <li aria-current="page" className="font-medium text-ink">Wonder Jar</li>
              </ol>
            </nav>

            <div className="mt-8 grid items-end gap-x-12 gap-y-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="text-[clamp(40px,6vw,92px)] font-black leading-[0.92] tracking-[-0.05em] text-ink">
                  Wonder Jar<span className="text-maroon"> — </span>Myth or Not
                </h1>
                <p className="mt-5 max-w-[56ch] text-[clamp(17.5px,1.7vw,22px)] font-light leading-[1.55] text-slate-ink">
                  {wonderJarSeries.intro}
                </p>
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-[24px] border border-line bg-white/65 p-5 sm:p-6">
                  <h2 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                    The series at a glance
                  </h2>
                  <dl className="mt-3 grid grid-cols-3 gap-3">
                    <div>
                      <dt className="text-[12px] font-semibold text-slate-ink">
                        Claims
                      </dt>
                      <dd className="mt-1 text-[30px] font-black leading-none tracking-[-0.04em] text-ink">6</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] font-semibold text-slate-ink">
                        Full
                      </dt>
                      <dd className="mt-1 text-[30px] font-black leading-none tracking-[-0.04em] text-ink">3</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] font-semibold text-slate-ink">
                        Previews
                      </dt>
                      <dd className="mt-1 text-[30px] font-black leading-none tracking-[-0.04em] text-ink">3</dd>
                    </div>
                  </dl>
                  <p className="mt-4 border-t border-line pt-3 text-[13px] leading-relaxed text-slate-ink">
                    Illustrative editorial samples for the Explore Calvin design mockup.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {wonderJarSeries.steps.map((step) => (
                <div key={step.number} className="rounded-[24px] border border-line bg-white/65 p-5 sm:p-6">
                  <h2 className="text-[21px] font-bold leading-tight tracking-[-0.02em] text-ink">
                    <span className="mr-2 text-[13px] font-semibold text-maroon">{step.number}</span>
                    {step.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-ink">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <section aria-labelledby="claims-title" className="shell py-[clamp(44px,5vw,72px)]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <h2
              id="claims-title"
              className="text-[clamp(28px,3.2vw,46px)] font-bold leading-tight tracking-[-0.03em] text-ink"
            >
              The six claims
            </h2>
            <p className="text-[13px] text-slate-ink">Follow the jar from claim 01 to claim 06</p>
          </div>

          <ol className="border-b border-line">
            {wonderJarStories.map((story) => (
              <li key={story.slug} className="border-t border-line first:border-t-0">
                <Link
                  href={storyHref(story)}
                  className="group grid items-start gap-x-6 gap-y-3 px-1 py-7 transition-colors hover:bg-white/60 sm:grid-cols-12 sm:px-3"
                >
                  <span className="text-[clamp(28px,2.6vw,40px)] font-black leading-none tracking-[-0.04em] text-maroon/30 sm:col-span-1">
                    {String(story.seriesOrder).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 sm:col-span-8">
                    <h3 className="text-[clamp(20px,2vw,28px)] font-bold leading-[1.18] tracking-[-0.025em] text-ink transition-colors group-hover:text-maroon">
                      {story.claim}
                    </h3>
                    <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.65] text-slate-ink">
                      {story.title}
                    </p>
                    <StoryMeta story={story} showAuthor={false} className="mt-2.5" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:col-span-3 sm:flex-col sm:items-end">
                    {story.verdict ? <VerdictPill verdict={story.verdict} /> : null}
                    <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-ink">
                      {story.format}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-maroon">
                      {story.preview ? "Read preview" : "Read full article"}
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="jar-featured-title" className="shell pb-[clamp(56px,7vw,104px)]">
          <div className="grid items-center gap-x-10 gap-y-7 rounded-[clamp(24px,2.8vw,36px)] bg-paper-2 p-6 sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Link
                href={storyHref(brainStory)}
                aria-hidden="true"
                tabIndex={-1}
                className="block overflow-hidden rounded-[clamp(20px,2.2vw,28px)]"
              >
                <StoryCover
                  visual={brainStory.visual}
                  className="aspect-[16/10] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.025]"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <h2
                id="jar-featured-title"
                className="text-[clamp(27px,2.9vw,42px)] font-bold leading-[1.04] tracking-[-0.035em] text-ink"
              >
                <Link href={storyHref(brainStory)} className="transition-colors hover:text-maroon">
                  {brainStory.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.7] text-slate-ink">
                {brainStory.excerpt}
              </p>
              <StoryCredits story={brainStory} className="mt-4" />
              <Link
                href={storyHref(brainStory)}
                className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-5 text-[14px] font-semibold text-white transition-colors hover:bg-maroon-deep"
              >
                Read the full article
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="verdict-key-title" className="shell pb-[clamp(56px,7vw,104px)]">
          <div className="border-t border-line pt-8">
            <h2
              id="verdict-key-title"
              className="text-[clamp(27px,3vw,42px)] font-bold leading-tight tracking-[-0.03em] text-ink"
            >
              How to read a verdict
            </h2>
            <p className="mt-3 max-w-[66ch] text-[15.5px] leading-[1.7] text-slate-ink">
              A verdict is a summary, not a score. It says how well a claim holds up as worded, and
              each category leaves room for the part of the claim that is right.
            </p>
            <dl className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {verdictGuide.map((entry) => (
                <div key={entry.verdict} className="rounded-[22px] border border-line bg-white/65 p-4">
                  <dt>
                    <VerdictPill verdict={entry.verdict} />
                  </dt>
                  <dd className="mt-3 text-[13.5px] leading-[1.65] text-slate-ink">{entry.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/wonder-space"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-5 py-3 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All Wonder Space stories
            </Link>
            <Link
              href="/stories"
              className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[14px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
            >
              Discover every story
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        <HubFooterLinks current="wonder-space" />
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { HubFooterLinks, InitiativeHero } from "@/components/editorial/InitiativeHub";
import { StoryCard } from "@/components/editorial/StoryCard";
import { ArrowRight } from "@/components/ui/Icons";
import { storiesFor, wonderJarSeries, wonderJarStories } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Wonder Space | Explore Calvin",
  description:
    "Wonder Space gives familiar claims a second look. Read Wonder Jar — Myth or Not and every Wonder Space story. An illustrative editorial mockup for Explore Calvin.",
};

export default function WonderSpacePage() {
  const items = storiesFor("wonder-space");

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
        <InitiativeHero id="wonder-space" />

        <section aria-labelledby="series-title" className="shell pt-[clamp(48px,6vw,88px)]">
          <div className="relative isolate overflow-hidden rounded-[clamp(26px,3vw,40px)] bg-maroon p-6 text-white shadow-[0_36px_80px_-50px_rgba(128,5,7,0.8)] sm:p-9 lg:p-12">
            <div className="grid items-start gap-x-12 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2
                  id="series-title"
                  className="text-[clamp(34px,4.4vw,64px)] font-black leading-[0.96] tracking-[-0.045em]"
                >
                  Wonder Jar — Myth or Not
                </h2>
                <p className="mt-4 max-w-[54ch] text-[clamp(16.5px,1.4vw,19px)] leading-[1.7] text-white/80">
                  {wonderJarSeries.intro}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {wonderJarSeries.steps.map((step) => (
                    <div
                      key={step.number}
                      className="rounded-[20px] border border-white/15 bg-white/[0.07] p-4"
                    >
                      <h3 className="text-[18px] font-bold leading-tight tracking-[-0.02em]">
                        <span className="mr-2 text-[13px] font-semibold text-gold">{step.number}</span>
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/75">{step.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={wonderJarSeries.path}
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-gold px-5 text-[14px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
                  >
                    Open the series
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <span className="text-[13px] text-white/70">
                    3 full articles · 3 previews · sample content
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[24px] border border-white/15 bg-white/[0.06] p-5 sm:p-6">
                  <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-white">
                    In the jar
                  </h3>
                  <ul className="mt-3">
                    {wonderJarStories.map((story) => (
                      <li key={story.slug} className="border-t border-white/12">
                        <Link
                          href={`/stories/${story.slug}`}
                          className="group flex items-center gap-3 py-3"
                        >
                          <span className="w-6 shrink-0 text-[11.5px] font-bold text-gold">
                            {String(story.seriesOrder).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1 text-[14.5px] font-medium leading-snug text-white/90 transition-colors group-hover:text-gold">
                            {story.title}
                          </span>
                          <span className="shrink-0 text-[11.5px] font-semibold text-white/55">
                            {story.preview ? "Preview" : "Full"}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="ws-stories" className="shell py-[clamp(56px,7vw,104px)]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <h2
              id="ws-stories"
              className="text-[clamp(28px,3.2vw,46px)] font-bold leading-tight tracking-[-0.03em] text-ink"
            >
              All Wonder Space stories
            </h2>
            <p className="text-[13px] text-slate-ink">
              {items.length} illustrative {items.length === 1 ? "story" : "stories"}
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {items.map((story) => (
              <StoryCard key={story.slug} story={story} variant="photo" />
            ))}
          </div>

          <p className="mt-12 max-w-[78ch] text-[13px] leading-relaxed text-slate-ink">
            All stories are illustrative editorial samples for the Explore Calvin design mockup.
            Author names are fictional and marked as illustrative. Science references link to the
            external sources used to check each claim.
          </p>
        </section>

        <HubFooterLinks current="wonder-space" />
      </main>

      <Footer />
    </div>
  );
}

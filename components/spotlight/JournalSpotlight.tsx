import Link from "next/link";
import { activeSpotlight, otherSpotlights, spotlightHref } from "@/data/editorial";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SpotlightFeature } from "./SpotlightFeature";
import { SpotlightSignature, SpotlightThumb } from "./SpotlightBits";

/* Explore Spotlight inside the Explore Journal portal. It sits before the
   featured story and the latest feed, with a compact archive strip below. */
export function JournalSpotlight() {
  const spotlight = activeSpotlight;
  const previous = otherSpotlights(spotlight.slug);

  return (
    <section
      id="spotlight"
      aria-labelledby="journal-spotlight-title"
      className="relative scroll-mt-24 bg-paper pb-[clamp(44px,5vw,72px)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-t border-ink/10 pt-8">
          <div>
            <Link
              href="/journal/spotlight"
              aria-label="Explore Spotlight archive"
              className="inline-block rounded-xl transition-opacity hover:opacity-80"
            >
              <SpotlightSignature className="text-[clamp(26px,2.8vw,38px)]" />
            </Link>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-slate-ink">
              A curated editorial feature: one subject, collection or project, chosen by the
              editors and explored from several directions.
            </p>
          </div>
          <Link
            href="/journal/spotlight"
            className="group inline-flex items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
          >
            All spotlights
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-8">
          <SpotlightFeature spotlight={spotlight} headingId="journal-spotlight-title" />
        </div>

        <div className="mt-9 border-t border-line pt-5">
          <p className="text-[13px] font-semibold text-ink">Previous spotlights</p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {previous.map((item) => (
              <li key={item.slug}>
                <Link
                  href={spotlightHref(item)}
                  className="group flex h-full items-center gap-3 rounded-[20px] border border-ink/10 bg-white/50 p-2.5 pr-4 transition-colors hover:border-maroon/40 hover:bg-white"
                >
                  <SpotlightThumb visual={item.hero} className="h-14 w-[74px]" />
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold text-maroon">
                      {item.format}
                    </span>
                    <span className="mt-0.5 block text-[14.5px] font-bold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-maroon">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[12px] text-slate-ink">
                      {item.entries.length} entries · {item.periodLabel}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

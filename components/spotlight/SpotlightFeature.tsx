import Link from "next/link";
import { spotlightHref, type Spotlight } from "@/data/editorial";
import { ArrowRight } from "@/components/ui/Icons";
import {
  SpotlightCover,
  SpotlightFormatPill,
  SpotlightStatusPill,
} from "./SpotlightBits";

/* The main Spotlight presentation, shared by the Journal portal and the
   Spotlight archive page. It is an editorial feature, not a story card. */
export function SpotlightFeature({
  spotlight,
  headingId,
}: {
  spotlight: Spotlight;
  headingId: string;
}) {
  const lead = spotlight.titleLead;
  const rest = spotlight.title.slice(lead.length).trim();
  const initiatives = new Set(spotlight.entries.map((entry) => entry.story.initiative)).size;
  const href = spotlightHref(spotlight);

  return (
    <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Link
          href={href}
          aria-hidden="true"
          tabIndex={-1}
          className="group block overflow-hidden rounded-[clamp(26px,3vw,40px)] shadow-[0_36px_80px_-56px_rgba(23,24,28,0.55)]"
        >
          <SpotlightCover
            visual={spotlight.hero}
            priority
            className="aspect-[16/10] w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            sizes="(min-width: 1024px) 56vw, 100vw"
          />
        </Link>
      </div>

      <div className="min-w-0 lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2">
          <SpotlightFormatPill format={spotlight.format} />
          <SpotlightStatusPill label={spotlight.status} />
        </div>
        <p className="mt-2.5 text-[12.5px] text-slate-ink">{spotlight.periodLabel}</p>

        <h2
          id={headingId}
          className="mt-3 text-[clamp(38px,4.4vw,64px)] leading-[0.95] tracking-[-0.045em] text-ink"
        >
          <Link href={href} className="transition-colors hover:text-maroon">
            {lead ? (
              <>
                <span className="font-light">{lead}</span>{" "}
                <span className="font-black text-maroon">{rest}</span>
              </>
            ) : (
              <span className="font-black">{spotlight.title}</span>
            )}
          </Link>
        </h2>

        <p className="mt-4 max-w-[28ch] text-[clamp(20px,1.9vw,27px)] font-light leading-[1.35] tracking-[-0.015em] text-ink/85">
          {spotlight.intro}
        </p>
        <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-slate-ink">
          {spotlight.dek}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href={href}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
          >
            Explore the Spotlight
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <span className="text-[13px] text-slate-ink">
            {spotlight.entries.length} curated entries · {initiatives}{" "}
            {initiatives === 1 ? "initiative" : "initiatives"}
          </span>
        </div>
      </div>
    </div>
  );
}

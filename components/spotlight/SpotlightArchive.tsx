import Link from "next/link";
import { spotlightHref, type Spotlight } from "@/data/editorial";
import { ArrowRight } from "@/components/ui/Icons";
import { SpotlightCover, SpotlightFormatPill } from "./SpotlightBits";

/* Archive grid used on the Spotlight archive page and the detail pages. */
export function SpotlightArchiveGrid({ items }: { items: Spotlight[] }) {
  return (
    <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
      {items.map((item) => {
        const initiatives = new Set(item.entries.map((entry) => entry.story.initiative)).size;
        const href = spotlightHref(item);

        return (
          <article key={item.slug} className="group flex h-full flex-col">
            <Link
              href={href}
              aria-hidden="true"
              tabIndex={-1}
              className="block overflow-hidden rounded-[clamp(20px,2.2vw,28px)]"
            >
              <SpotlightCover
                visual={item.hero}
                className="aspect-[16/10] w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                sizes="(min-width: 768px) 30vw, 100vw"
              />
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <SpotlightFormatPill format={item.format} />
              {item.active ? (
                <span className="text-[12px] font-semibold text-maroon">Showing now</span>
              ) : null}
            </div>
            <p className="mt-2 text-[12.5px] text-slate-ink">
              {item.periodLabel} · {item.entries.length} entries · {initiatives}{" "}
              {initiatives === 1 ? "initiative" : "initiatives"}
            </p>
            <h3 className="mt-1.5 text-[clamp(21px,2vw,27px)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
              <Link href={href} className="transition-colors hover:text-maroon">
                {item.title}
              </Link>
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-ink">{item.summary}</p>
            <Link
              href={href}
              className="group/link mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-semibold text-maroon transition-colors hover:text-ink"
            >
              Open the Spotlight
              <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}

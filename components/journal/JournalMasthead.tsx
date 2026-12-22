import Link from "next/link";
import { ArrowDown } from "@/components/ui/Icons";

const jumpLinks = [
  { label: "Explore Spotlight", href: "#spotlight" },
  { label: "Latest publications", href: "#latest" },
  { label: "Browse by initiative", href: "#initiatives" },
  { label: "Wonder Jar series", href: "#series" },
  { label: "More to explore", href: "#more" },
];

export function JournalMasthead() {
  return (
    <header className="relative isolate overflow-hidden bg-paper pb-[clamp(40px,5vw,68px)] pt-[clamp(108px,10vw,148px)]">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-ink/10 pb-4 text-[13px] text-slate-ink">
          <p className="font-semibold text-ink">Explore Calvin</p>
          <p>The editorial portal · Calvin Institute of Technology</p>
        </div>

        <h1 className="mt-7 text-[clamp(52px,9.6vw,140px)] leading-[0.86] tracking-[-0.05em] text-ink">
          <span className="font-light">Explore</span>{" "}
          <span className="font-black text-maroon">Journal</span>
        </h1>

        <div className="mt-8 grid items-start gap-x-12 gap-y-7 lg:grid-cols-12">
          <p className="max-w-[30ch] text-[clamp(21px,2.1vw,30px)] font-light leading-[1.35] tracking-[-0.015em] text-ink/85 lg:col-span-7">
            Curiosity has no single direction. Explore ideas, stories, discoveries, and challenges
            worth spending time on.
          </p>
          <div className="lg:col-span-5">
            <p className="max-w-[48ch] text-[14.5px] leading-[1.7] text-slate-ink">
              <span className="font-semibold text-ink">About this portal.</span> New writing from
              Wonder Space, The U Project, Your Next Chapter and Challenge Accepted!. All bylines
              and articles here are illustrative sample content for the Explore Calvin design
              mockup.
            </p>
            <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2">
              {jumpLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/12 bg-white/60 px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-white"
                >
                  {link.label}
                  <ArrowDown className="size-3.5 opacity-60" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

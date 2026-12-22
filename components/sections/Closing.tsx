import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { closingLinks, initiatives } from "@/data/explore";

export function Closing() {
  return (
    <section
      aria-labelledby="closing-title"
      className="relative overflow-hidden bg-paper py-[clamp(72px,8vw,128px)]"
    >
      <div className="shell">
        <div className="grid items-end gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2
              id="closing-title"
              className="text-[clamp(44px,7vw,104px)] font-black leading-[0.9] tracking-[-0.05em] text-ink"
            >
              Keep exploring<span className="text-maroon">.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[42ch] text-[clamp(16.5px,1.4vw,19px)] leading-[1.65] text-slate-ink">
              Admissions, study programmes, scholarships, campus visits, and contact are all on
              calvin.ac.id.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://apply.calvin.ac.id/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
              >
                Apply Now{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="https://cit.to/calvinvisit"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-5 text-[14.5px] font-medium text-ink transition-colors hover:border-ink/30 hover:bg-white"
              >
                Schedule a Visit{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-12 border-t border-line pt-6">
          <ul className="flex flex-wrap gap-x-2 gap-y-2">
            {closingLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[14px] font-medium text-ink/80 transition-colors hover:bg-paper-2 hover:text-maroon"
                >
                  {link.label} <ArrowUpRight className="size-3.5 opacity-60" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[74ch] text-[13px] leading-relaxed text-slate-ink">
            {initiatives.map((entry) => entry.name).join(", ")} do not have published pages on
            calvin.ac.id yet, so their links open CIT’s site search.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

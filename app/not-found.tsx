import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main id="main" className="shell pb-[clamp(64px,8vw,112px)] pt-[clamp(120px,12vw,170px)]">
        <h1 className="max-w-[16ch] text-[clamp(44px,7vw,104px)] font-black leading-[0.92] tracking-[-0.05em] text-ink">
          This page has wandered off.
        </h1>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.7] text-slate-ink">
          The story or page you asked for is not here. Return to Discover to browse every story, or
          go back to the Explore Calvin homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/stories"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-maroon-deep"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Discover
          </Link>
          <Link
            href="/"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-5 text-[14.5px] font-medium text-ink transition-colors hover:border-ink/30 hover:bg-white"
          >
            Explore Calvin home
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JournalMasthead } from "@/components/journal/JournalMasthead";
import { JournalSpotlight } from "@/components/spotlight/JournalSpotlight";
import { JournalFeatured } from "@/components/journal/JournalFeatured";
import { JournalLatest } from "@/components/journal/JournalLatest";
import { JournalInitiatives } from "@/components/journal/JournalInitiatives";
import { JournalSeries } from "@/components/journal/JournalSeries";
import { JournalMore } from "@/components/journal/JournalMore";
import { sortedStories } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Explore Journal | Explore Calvin",
  description:
    "Explore Journal is the editorial portal of Explore Calvin: Explore Spotlight, featured stories, the latest publications, four initiatives, the Wonder Jar series and more. An illustrative editorial mockup for Calvin Institute of Technology.",
};

export default function JournalPage() {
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
        <JournalMasthead />
        <JournalSpotlight />
        <JournalFeatured />
        <JournalLatest stories={sortedStories} />
        <JournalInitiatives />
        <JournalSeries />
        <JournalMore />
      </main>
      <Footer />
    </div>
  );
}

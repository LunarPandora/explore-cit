import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { StoriesIndex } from "@/components/editorial/StoriesIndex";
import { sortedStories } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Discover | Explore Calvin",
  description:
    "Browse every story from Wonder Space, The U Project, Your Next Chapter and Challenge Accepted!. An illustrative editorial mockup for Explore Calvin.",
};

export default function StoriesPage() {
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
        <StoriesIndex stories={sortedStories} />
      </main>
      <Footer />
    </div>
  );
}

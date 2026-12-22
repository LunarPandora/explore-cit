import { ChallengeAccepted } from "@/components/sections/ChallengeAccepted";
import { Closing } from "@/components/sections/Closing";
import { FeaturedStory } from "@/components/sections/FeaturedStory";
import { Hero } from "@/components/sections/Hero";
import { LatestStories } from "@/components/sections/LatestStories";
import { NextChapter } from "@/components/sections/NextChapter";
import { RecentlyPublished } from "@/components/sections/RecentlyPublished";
import { UProject } from "@/components/sections/UProject";
import { WonderSpace } from "@/components/sections/WonderSpace";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export default function ExploreCalvinPage() {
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
        <Hero />
        <FeaturedStory />
        <LatestStories />
        <WonderSpace />
        <UProject />
        <NextChapter />
        <ChallengeAccepted />
        <RecentlyPublished />
        <Closing />
      </main>

      <Footer />
    </div>
  );
}

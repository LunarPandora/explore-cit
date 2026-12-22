import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { InitiativeHub } from "@/components/editorial/InitiativeHub";

export const metadata: Metadata = {
  title: "Your Next Chapter | Explore Calvin",
  description:
    "A steady guide to exploring interests, academic pathways and preparing for university life. An illustrative editorial mockup for Explore Calvin.",
};

export default function NextChapterPage() {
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
        <InitiativeHub id="next-chapter" />
      </main>
      <Footer />
    </div>
  );
}

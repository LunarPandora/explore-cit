import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { InitiativeHub } from "@/components/editorial/InitiativeHub";

export const metadata: Metadata = {
  title: "The U Project | Explore Calvin",
  description:
    "The U Project tells student-led projects and creative experiments through process, photography and outcomes. An illustrative editorial mockup for Explore Calvin.",
};

export default function UProjectPage() {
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
        <InitiativeHub id="u-project" />
      </main>
      <Footer />
    </div>
  );
}

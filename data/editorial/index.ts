import { initiatives, wonderLinks, uProjectLinks, chapters, challengeLinks } from "@/data/explore";
import type { LinkItem } from "@/data/explore";
import type { InitiativeId, Story } from "./types";
import { brainStory } from "./wonder-jar-brain";
import { lightningStory } from "./wonder-jar-lightning";
import { waterStory } from "./wonder-jar-water";
import { shavingStory, tongueStory, greatWallStory } from "./wonder-jar-previews";
import { uProjectStory } from "./u-project";
import { nextChapterStory } from "./next-chapter";
import { challengeStory } from "./challenge";
import {
  repairTableStory,
  processJournalStory,
  campusVisitStory,
  scientistsStory,
  challengeTwoStory,
  challengeThreeStory,
} from "./journal-extra";
import {
  brainSleepStory,
  brainMemoryStory,
  uLearnStory,
  neuroscienceStory,
  brainTeaserStory,
} from "./spotlight-brain";

export * from "./types";
export { verdictGuide } from "./types";
export { brainStory } from "./wonder-jar-brain";
export { lightningStory } from "./wonder-jar-lightning";
export { waterStory } from "./wonder-jar-water";
export { shavingStory, tongueStory, greatWallStory } from "./wonder-jar-previews";
export { uProjectStory } from "./u-project";
export { nextChapterStory } from "./next-chapter";
export { challengeStory } from "./challenge";
export {
  repairTableStory,
  processJournalStory,
  campusVisitStory,
  scientistsStory,
  challengeTwoStory,
  challengeThreeStory,
} from "./journal-extra";
export {
  brainSleepStory,
  brainMemoryStory,
  uLearnStory,
  neuroscienceStory,
  brainTeaserStory,
} from "./spotlight-brain";
export {
  spotlights,
  activeSpotlight,
  previousSpotlights,
  getSpotlight,
  spotlightHref,
  otherSpotlights,
  spotlightFormats,
} from "./spotlights";
export type { Spotlight, SpotlightEntry, SpotlightFormat } from "./spotlights";

/* Every article in this study is an illustrative editorial sample. Bylines
   are fictional and marked as such on article pages. */
export const stories: Story[] = [
  brainStory,
  brainSleepStory,
  brainMemoryStory,
  uLearnStory,
  neuroscienceStory,
  brainTeaserStory,
  uProjectStory,
  shavingStory,
  nextChapterStory,
  lightningStory,
  challengeStory,
  tongueStory,
  greatWallStory,
  waterStory,
  repairTableStory,
  processJournalStory,
  campusVisitStory,
  scientistsStory,
  challengeTwoStory,
  challengeThreeStory,
];

const byDateDesc = (a: Story, b: Story) => b.publishedAt.localeCompare(a.publishedAt);
export const sortedStories = [...stories].sort(byDateDesc);

export function getStory(slug: string): Story | undefined {
  return stories.find((story) => story.slug === slug);
}

export function storyHref(story: Story) {
  return `/stories/${story.slug}`;
}

export function storiesFor(initiative: InitiativeId) {
  return sortedStories.filter((story) => story.initiative === initiative);
}

export const wonderJarStories = stories
  .filter((story) => story.seriesSlug === "wonder-jar")
  .sort((a, b) => (a.seriesOrder ?? 99) - (b.seriesOrder ?? 99));

export function latestStories(count: number, excludeSlug?: string) {
  return sortedStories.filter((story) => story.slug !== excludeSlug).slice(0, count);
}

export const featuredStory = brainStory;

export function relatedStories(story: Story, count = 3): Story[] {
  const score = (other: Story) => {
    if (other.seriesSlug && other.seriesSlug === story.seriesSlug) return 0;
    if (other.initiative === story.initiative) return 1;
    return 2;
  };
  return sortedStories
    .filter((other) => other.slug !== story.slug)
    .sort((a, b) => score(a) - score(b) || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, count);
}

export function formatDate(iso: string, style: "long" | "short" = "long") {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(
    "en-GB",
    style === "long"
      ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
      : { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  ).format(date);
}

export function readingLabel(minutes: number) {
  return `${minutes} min read`;
}

/* ---------- Navigation and initiative metadata ---------- */

export const navItems = [
  { label: "Journal", href: "/journal" },
  { label: "Discover", href: "/stories" },
  ...initiatives.map((item) => ({ label: item.name, href: `/${item.id}` })),
];

/* Fixed topic order for the Explore Journal filters. */
export const journalTopics = ["Science", "Health", "Making", "Guidance", "Thinking"];

export const editorPicks = [
  {
    slug: "eight-glasses-of-water",
    note: "A clear look at the verdict “context-dependent”: why a familiar rule can help some people and still mislead everyone.",
  },
  {
    slug: "project-lontar-notebooks",
    note: "How The U Project tells a making story: the brief, the failed binding and the open table at the end.",
  },
  {
    slug: "choosing-your-next-chapter",
    note: "A calm, practical guide for anyone who does not have a five-year plan yet.",
  },
];

export function initiativeById(id: InitiativeId) {
  return initiatives.find((item) => item.id === id)!;
}

export function initiativeHref(id: InitiativeId) {
  return `/${id}`;
}

export type InitiativeHubInfo = {
  id: InitiativeId;
  index: string;
  name: string;
  character: string;
  heading: string;
  intro: string;
  links: LinkItem[];
  linksTitle: string;
  tone: "paper" | "maroon" | "paper2" | "dark";
  note?: string;
};

export const initiativeHubs: Record<InitiativeId, InitiativeHubInfo> = {
  "wonder-space": {
    id: "wonder-space",
    index: "01",
    name: "Wonder Space",
    character: "Intellectual curiosity and editorial discovery.",
    heading: "Questions worth opening.",
    intro:
      "Wonder Space gives familiar claims a second look. We take the things people repeat at dinner tables and ask what evidence stands behind them, what the claim gets right, and what it leaves out. Our first series, Wonder Jar — Myth or Not, puts six everyday beliefs under review.",
    links: wonderLinks,
    linksTitle: "Where curiosity leads on calvin.ac.id",
    tone: "paper",
  },
  "u-project": {
    id: "u-project",
    index: "02",
    name: "The U Project",
    character: "Creativity, projects, and making.",
    heading: "The work behind the work.",
    intro:
      "The U Project tells student-led projects, creative experiments and campus initiatives as stories: the first question, the failed test, the revised plan and what changed in the end. For this design study, the project story shown here is a clearly labelled fictional example.",
    links: uProjectLinks,
    linksTitle: "Spaces to meet and make on calvin.ac.id",
    tone: "maroon",
    note: "The project story in this section is illustrative mock content, not a record of a real CIT student project.",
  },
  "next-chapter": {
    id: "next-chapter",
    index: "03",
    name: "Your Next Chapter",
    character: "Possibilities, development, and exploration.",
    heading: "A steadier way to choose a next step.",
    intro:
      "Your Next Chapter is a guide for the step you are taking now: exploring interests, understanding academic pathways and preparing for university life without turning a decision into a deadline. Encouraging and practical, never a sales pitch.",
    links: chapters,
    linksTitle: "Real steps on calvin.ac.id",
    tone: "paper2",
  },
  "challenge-accepted": {
    id: "challenge-accepted",
    index: "04",
    name: "Challenge Accepted!",
    character: "Participation, problem-solving, and challenges.",
    heading: "A question you can try on.",
    intro:
      "Challenge Accepted! invites readers to sit with a real question and try an answer. Each challenge starts with a familiar claim or a small problem, sets out a way to think about it and leaves room for your own reasoning.",
    links: challengeLinks,
    linksTitle: "On the record at calvin.ac.id",
    tone: "dark",
  },
};

/* ---------- Wonder Jar series presentation ---------- */

export const wonderJarSeries = {
  slug: "wonder-jar",
  path: "/wonder-space/wonder-jar",
  name: "Wonder Jar — Myth or Not",
  kicker: "Wonder Space · Series 01",
  format: "Series 01",
  short: "Six claims, held up to the light.",
  intro:
    "Six claims we have all heard, each placed in a jar and held up to the light. Every story follows the same path: what is being claimed, what the evidence shows, where the claim slips, and a verdict that tries to be fair. Three stories are developed in full for this mockup; three are previews.",
  steps: [
    {
      number: "01",
      title: "The claim",
      text: "We start with the saying as people actually repeat it, without softening the wording.",
    },
    {
      number: "02",
      title: "The evidence",
      text: "We ask what is known, what is measured, and what the sources really say.",
    },
    {
      number: "03",
      title: "The verdict",
      text: "We name the claim's status and explain what it gets right, where it slips, and why the distinction matters.",
    },
  ],
};

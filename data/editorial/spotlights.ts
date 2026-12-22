import type { Story, StoryVisual } from "./types";
import { brainStory } from "./wonder-jar-brain";
import {
  brainSleepStory,
  brainMemoryStory,
  uLearnStory,
  neuroscienceStory,
  brainTeaserStory,
} from "./spotlight-brain";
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
} from "./journal-extra";

/* Explore Spotlight: curated editorial features.

   Concept for the future Editorial Studio: a Spotlight is a collection that
   references existing stories. It stores its own title, introduction, cover,
   format, status and active window, and keeps an ordered list of story
   references with a short editor's note for each. Nothing here duplicates
   story content, and all four formats run on the same structure below.

   Every Spotlight in this file is an illustrative editorial sample for the
   Explore Calvin design mockup. */

export type SpotlightFormat = "Topic of the Week" | "Editor's Pick" | "Deep Dive" | "Special Feature";

export type SpotlightEntry = {
  story: Story;
  /* One editor's line that says why this entry is in the collection. */
  note: string;
  /* Optional pull line used by the deeper panel compositions. */
  pull?: string;
  /* Optional label for the entry link. */
  cta?: string;
};

export type Spotlight = {
  slug: string;
  format: SpotlightFormat;
  /* Editorial status shown beside the format, e.g. "This week". */
  status: string;
  /* Only one Spotlight is active at a time in this mockup. */
  active: boolean;
  /* Active period, kept as data for a future scheduling control. */
  window: { start: string; end: string };
  periodLabel: string;
  title: string;
  /* First part of the title, set in light type for the feature lockup. */
  titleLead: string;
  /* Short editorial introduction used in the hero. */
  intro: string;
  /* One supporting line under the introduction. */
  dek: string;
  /* One-line description for archive cards. */
  summary: string;
  topicLine: string;
  hero: StoryVisual;
  /* True when the hero is a typographic illustration, not a photograph. */
  heroIllustration?: boolean;
  editorial: {
    heading: string;
    lead: string;
    paragraphs: string[];
    pullQuote: string;
    note: string;
  };
  entries: SpotlightEntry[];
  threads: { label: string; note: string }[];
  furtherStories: Story[];
  furtherLinks: { label: string; href: string; note: string }[];
};

export const spotlightFormats: { name: SpotlightFormat; note: string }[] = [
  {
    name: "Topic of the Week",
    note: "A recurring exploration of one subject, refreshed on a regular schedule.",
  },
  {
    name: "Editor's Pick",
    note: "One article or project the editorial team thinks deserves a closer look.",
  },
  {
    name: "Deep Dive",
    note: "A curated collection that goes further into a subject over several entries.",
  },
  {
    name: "Special Feature",
    note: "A timely or event-related editorial presentation, tied to a moment in the year.",
  },
];

const brainSpotlight: Spotlight = {
  slug: "curious-human-brain",
  format: "Topic of the Week",
  status: "This week",
  active: true,
  window: { start: "2026-12-15", end: "2026-12-21" },
  periodLabel: "15–21 December 2026",
  title: "The Curious Human Brain",
  titleLead: "The Curious",
  intro: "How much do we really know about the organ that makes us who we are?",
  dek: "A curated collection on neuroscience, memory, perception and the myths that refuse to retire.",
  summary:
    "How much do we really know about the organ that makes us who we are? Six entries on neuroscience, memory, sleep and learning.",
  topicLine: "Neuroscience · Memory · Perception · Misconceptions",
  hero: {
    kind: "photo",
    src: "/photos/research-lab.jpg",
    alt: "Students in white lab coats talking at a bench while one of them adjusts a microscope in a laboratory at Calvin Institute of Technology.",
  },
  editorial: {
    heading: "A subject worth staying with",
    lead: "The brain is the only organ that studies itself, and almost everyone carries a few confident opinions about how it works.",
    paragraphs: [
      "Some of those opinions are useful shortcuts. Others are myths with good publicity: that most of us use a tenth of our brain, that sleep is a simple shutdown, that memory works like a camera. Each one is worth holding up to the light, not to catch anyone out, but because the accurate version is usually more interesting.",
      "The brain matters in ordinary life, too. It is there in a late-night revision session, a first visit to a new place, a habit you are trying to build. This Spotlight gathers six entries from four initiatives: an investigation of a stubborn myth, two explainers on sleep and memory, a fictional project about learning, a field guide to studying neuroscience, and a challenge to try for yourself.",
    ],
    pullQuote:
      "The brain is not a locked room with a hidden switch. It is a working system, and much of what helps it is ordinary: sleep, attention, practice and time.",
    note: "This Spotlight is an illustrative editorial feature, written as sample content for the Explore Calvin design mockup. Its articles, authors and student projects are fictional. The lead photograph shows a laboratory session at Calvin Institute of Technology; it is used as editorial imagery and is not part of a research study described here. Links to calvin.ac.id are real.",
  },
  entries: [
    {
      story: brainStory,
      note: "Start with the claim that refuses to retire. The 10-percent myth is a useful way into the subject because it shows how a tidy story can outrun the evidence.",
    },
    {
      story: brainSleepStory,
      note: "If the brain stays busy at night, what is it doing? A look at memory, waste clearance and attention.",
    },
    {
      story: brainMemoryStory,
      note: "Memory is rebuilt each time we use it. That explains both its power and its cracks.",
    },
    {
      story: uLearnStory,
      note: "The topic leaves the lab: a fictional student team turns a question about learning into a small experiment of their own.",
      pull: "The team kept one rule: test it on yourselves before you ask anyone else to try it.",
      cta: "Read the project story",
    },
    {
      story: neuroscienceStory,
      note: "For anyone who wants to turn an interest in the brain into a next step, with questions to try before choosing a programme.",
    },
    {
      story: brainTeaserStory,
      note: "A small test of fast answers. Try the bat-and-ball question before you read the explanation.",
    },
  ],
  threads: [
    { label: "Sleep", note: "Why the brain's night shift matters for memory and attention." },
    { label: "Memory", note: "How traces form, change and sometimes mislead." },
    { label: "Learning", note: "What self-testing, spacing and sleep do for a new idea." },
    { label: "Perception and myth", note: "How tidy claims about the brain survive the evidence." },
  ],
  furtherStories: [scientistsStory, nextChapterStory, challengeTwoStory],
  furtherLinks: [
    {
      label: "Calvin Research Center",
      href: "https://crc.calvin.ac.id/",
      note: "Research and inquiry at Calvin Institute of Technology.",
    },
    {
      label: "Reformed Liberal Arts Curriculum",
      href: "https://calvin.ac.id/rlac-cit/",
      note: "The curriculum across every programme.",
    },
    {
      label: "Explore Study Programs",
      href: "https://calvin.ac.id/undergraduate-program/",
      note: "All programmes, with their concentrations.",
    },
    {
      label: "Why Calvin",
      href: "https://calvin.ac.id/why/",
      note: "Who CIT is and what it holds to.",
    },
  ],
};

const kettleSpotlight: Spotlight = {
  slug: "kettle-and-the-question",
  format: "Editor's Pick",
  status: "Archived",
  active: false,
  window: { start: "2026-12-08", end: "2026-12-14" },
  periodLabel: "8–14 December 2026",
  title: "The Kettle and the Question",
  titleLead: "The Kettle",
  intro: "One broken kettle, three folding tables and a lesson in looking twice.",
  dek: "An editor's pick from The U Project: why a small repair project says more about making than a polished result.",
  summary:
    "A fictional repair table, a process journal and a project about old handouts: three ways of showing the work behind the work.",
  topicLine: "Making · Repair · Process · Documentation",
  hero: {
    kind: "type",
    display: "Look twice",
    kicker: "Editor's pick",
    tone: "gold",
  },
  heroIllustration: true,
  editorial: {
    heading: "Why we picked it",
    lead: "An Editor's Pick is one article or project the editors think deserves a closer look. This week it is a fictional repair table run by a mock team of CIT students.",
    paragraphs: [
      "What makes the story work is not the fixed kettle. It is the rule the team sets: nothing gets opened without the owner watching. That one decision slows the afternoon down and turns a repair into a shared lesson. The story lets the process lead, including the parts that stayed broken.",
      "We pair it with a field guide on keeping a process journal and the first U Project story, a notebook made from leftover handouts. Read together, the three pieces show what The U Project is for: documenting the messy middle so someone else can learn from it.",
    ],
    pullQuote: "The point of a project story is not the tidy ending. It is the trail of decisions that leads there.",
    note: "This Spotlight is an illustrative editorial feature for the Explore Calvin design mockup. Its articles, authors and projects are fictional. The hero is a typographic illustration; the photograph in the collection shows students at Pilgrims Café on the CIT campus and is used as editorial imagery for a fictional project. Links to calvin.ac.id are real.",
  },
  entries: [
    {
      story: repairTableStory,
      note: "The pick itself: a fictional campus repair table, told through the rule that shaped it.",
      cta: "Read the project story",
    },
    {
      story: processJournalStory,
      note: "The practical companion: a small system for keeping notes you will actually reopen.",
    },
    {
      story: uProjectStory,
      note: "The first project story: a fictional notebook, a failed binding and an open table.",
    },
  ],
  threads: [
    { label: "Repair", note: "Why a diagnosis takes longer than a fix, and why that is the useful part." },
    { label: "Process notes", note: "Lightweight ways to record decisions while the work is still fresh." },
    { label: "Documentation", note: "How a record of failed attempts becomes advice for the next team." },
  ],
  furtherStories: [challengeStory, brainSleepStory, nextChapterStory],
  furtherLinks: [
    {
      label: "Student Life",
      href: "https://calvin.ac.id/life-at-calvin/",
      note: "Dormitory, dining hall, chapel and cultural centre on one campus.",
    },
    {
      label: "Facilities and services",
      href: "https://calvin.ac.id/facility-and-services/",
      note: "Pilgrims Gym, the library and other campus facilities.",
    },
    {
      label: "Gallery",
      href: "https://calvin.ac.id/gallery/",
      note: "Photographs from events and gatherings on campus.",
    },
  ],
};

const deepDiveSpotlight: Spotlight = {
  slug: "everyday-science-under-review",
  format: "Deep Dive",
  status: "Archived",
  active: false,
  window: { start: "2026-12-01", end: "2026-12-07" },
  periodLabel: "1–7 December 2026",
  title: "Everyday Science, Under Review",
  titleLead: "Everyday Science,",
  intro: "Six familiar claims, tested against the evidence. A collection that shows how a careful second look works.",
  dek: "A deeper reading path through Wonder Jar — Myth or Not, with a field guide on what scientists do all day.",
  summary:
    "A deeper reading path through Wonder Jar — Myth or Not, plus a field guide on the ordinary craft behind a headline.",
  topicLine: "Science · Evidence · Verdicts · Everyday myths",
  hero: {
    kind: "type",
    display: "Myth?",
    kicker: "Six claims, tested",
    tone: "maroon",
  },
  heroIllustration: true,
  editorial: {
    heading: "How to hold a claim up to the light",
    lead: "A myth is rarely a simple lie. It is usually a real observation with the edges filed off until it fits a slogan.",
    paragraphs: [
      "This Deep Dive gathers the first Wonder Jar — Myth or Not series into one reading path. Each story follows the same route: the claim as people actually repeat it, the evidence, the place where the claim slips and a verdict that tries to be fair. Taken together, the six pieces show that a second look can be generous and still be exact.",
      "We close the collection with a field guide from Your Next Chapter on what scientists do all day. The two halves belong together. Testing a claim and noticing how knowledge is made are the same habit, practised at different distances.",
    ],
    pullQuote: "The point of a verdict is not to win the argument. It is to show what a claim gets right and where it slips.",
    note: "This Spotlight is an illustrative editorial feature for the Explore Calvin design mockup. Its articles and authors are fictional; the Wonder Jar stories summarise real published sources listed at the end of each article. The hero is a typographic illustration, not a photograph. Links to calvin.ac.id are real.",
  },
  entries: [
    {
      story: lightningStory,
      note: "Start with a saying that collapses under a quick look at the record.",
    },
    {
      story: waterStory,
      note: "A rule of thumb that helps some people and misleads everyone else.",
    },
    {
      story: tongueStory,
      note: "A school diagram that turned a small difference into hard borders.",
    },
    {
      story: shavingStory,
      note: "A real sensation attached to a false conclusion, in a preview of the next inquiry.",
      pull: "The observation feels undeniable. The conclusion people draw from it is where the story gets interesting.",
    },
    {
      story: greatWallStory,
      note: "A trivia favourite that hides a second question: visible to whom, and with what?",
    },
    {
      story: scientistsStory,
      note: "A field guide to the ordinary craft behind the headline: reading, measuring, repeating and noticing.",
    },
  ],
  threads: [
    { label: "Evidence", note: "What counts as a record, and who is doing the counting." },
    { label: "Risk and probability", note: "Why a small chance is not a rule that the event cannot happen." },
    { label: "Measurement", note: "How a frame, a unit or a definition can change the picture." },
    { label: "Everyday biology", note: "When a familiar sensation leads to a confident, wrong explanation." },
  ],
  furtherStories: [brainMemoryStory, brainSleepStory, brainTeaserStory],
  furtherLinks: [
    {
      label: "Calvin Research Center",
      href: "https://crc.calvin.ac.id/",
      note: "Research and inquiry at Calvin Institute of Technology.",
    },
    {
      label: "News",
      href: "https://calvin.ac.id/news-events-2-3/",
      note: "What the institution has published.",
    },
    {
      label: "Gallery",
      href: "https://calvin.ac.id/gallery/",
      note: "Photographs from events and gatherings on campus.",
    },
  ],
};

const featureSpotlight: Spotlight = {
  slug: "questions-before-you-choose",
  format: "Special Feature",
  status: "Archived",
  active: false,
  window: { start: "2026-11-24", end: "2026-11-30" },
  periodLabel: "24–30 November 2026",
  title: "Questions Before You Choose",
  titleLead: "Questions",
  intro: "A campus visit shows you the buildings. The useful answers come from the questions a brochure cannot print.",
  dek: "A special feature for campus visit season: what to ask, what to notice and how to test an interest before you decide.",
  summary:
    "For campus visit season: the questions worth asking, the pathways worth testing and the ordinary places that tell you most.",
  topicLine: "Guidance · Campus visits · Pathways · Choosing",
  hero: {
    kind: "photo",
    src: "/photos/menara-calvin-steps.jpg",
    alt: "The globe sculpture and the CIT tower at Menara Calvin, seen from the steps.",
  },
  editorial: {
    heading: "Why this feature, now",
    lead: "Late November and December are when many families book campus visits and start comparing options in earnest.",
    paragraphs: [
      "A tour is good at showing you a place at its most prepared. That is useful for getting your bearings, and it is not the same as seeing an ordinary Tuesday. This Special Feature collects the guides that help a visit do more: what to ask, what to notice and how to test an interest in a subject before you commit to it.",
      "The entries come from three initiatives. Your Next Chapter brings a field guide for visits and a steadier way to choose a pathway. The U Project shows what project work looks like when students document the process. Challenge Accepted! hands you a small prompt about checking a claim before you pass it on.",
    ],
    pullQuote: "A programme is not a promise; it is a structure of opportunities.",
    note: "This Spotlight is an illustrative editorial feature for the Explore Calvin design mockup. Its articles, authors and projects are fictional. The photograph shows students on the steps of Menara Calvin; it is used as editorial imagery and is not part of a visit schedule described here. Links to calvin.ac.id and cit.to are real.",
  },
  entries: [
    {
      story: campusVisitStory,
      note: "Start here: the questions that make a campus visit more than a tour.",
    },
    {
      story: nextChapterStory,
      note: "A calmer way to think about choosing, for anyone without a five-year plan.",
    },
    {
      story: scientistsStory,
      note: "What the study of science feels like on a normal day, beyond the highlight reel.",
    },
    {
      story: uProjectStory,
      note: "What a modest, well-documented project looks like from the inside.",
      pull: "The outcome was modest on purpose. A first project does not need to change the campus.",
    },
    {
      story: challengeTwoStory,
      note: "A five-minute prompt on checking whether two sources are really two.",
      cta: "Take the challenge",
    },
  ],
  threads: [
    { label: "Campus visits", note: "Questions that reveal an ordinary day, not only the open house." },
    { label: "Programmes", note: "How to read a course list and notice what genuinely holds your attention." },
    { label: "Student life", note: "The places and routines that shape a week outside class." },
    { label: "Applications", note: "Deadlines are easier when preparation starts early and simply." },
  ],
  furtherStories: [brainSleepStory, lightningStory, challengeStory],
  furtherLinks: [
    {
      label: "Schedule a Visit",
      href: "https://cit.to/calvinvisit",
      note: "Book a campus visit.",
    },
    {
      label: "Explore Study Programs",
      href: "https://calvin.ac.id/undergraduate-program/",
      note: "All programmes, with their concentrations.",
    },
    {
      label: "Admissions FAQ",
      href: "https://calvin.ac.id/faq/",
      note: "Answers to admissions questions.",
    },
    {
      label: "Student Life",
      href: "https://calvin.ac.id/life-at-calvin/",
      note: "Dormitory, dining hall, chapel and cultural centre on one campus.",
    },
  ],
};

export const spotlights: Spotlight[] = [
  brainSpotlight,
  kettleSpotlight,
  deepDiveSpotlight,
  featureSpotlight,
];

export const activeSpotlight = spotlights.find((item) => item.active) ?? spotlights[0];

export const previousSpotlights = spotlights.filter((item) => !item.active);

export function getSpotlight(slug: string): Spotlight | undefined {
  return spotlights.find((item) => item.slug === slug);
}

export function spotlightHref(spotlight: Pick<Spotlight, "slug"> | string) {
  const slug = typeof spotlight === "string" ? spotlight : spotlight.slug;
  return `/journal/spotlight/${slug}`;
}

/* Other Spotlights, with the active one first. */
export function otherSpotlights(slug: string): Spotlight[] {
  return spotlights
    .filter((item) => item.slug !== slug)
    .sort((a, b) => Number(b.active) - Number(a.active));
}

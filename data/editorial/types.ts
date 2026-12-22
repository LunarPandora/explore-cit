export type InitiativeId =
  | "wonder-space"
  | "u-project"
  | "next-chapter"
  | "challenge-accepted";

export type StoryTone = "maroon" | "ink" | "navy" | "paper2" | "gold";

export type Verdict = "Myth" | "True" | "Partly true" | "Misleading" | "Context-dependent";

export type StoryVisual =
  | {
      kind: "photo";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      kind: "type";
      display: string;
      kicker: string;
      caption?: string;
      tone: StoryTone;
    };

export type StoryReference = {
  title: string;
  source: string;
  url: string;
  note?: string;
};

export type StoryLink = {
  label: string;
  href: string;
  note: string;
  external?: boolean;
};

export type StoryBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "list"; ordered?: boolean; title?: string; items: string[] }
  | { type: "facts"; title: string; note?: string; items: { label: string; value: string }[] }
  | { type: "verdict"; verdict: Verdict; title: string; text: string }
  | { type: "preview"; label: string; text: string; planned: string[] }
  | { type: "challenge" }
  | { type: "links"; title: string; items: StoryLink[] };

export type StoryPreview = {
  label: string;
  note: string;
  planned: string[];
};

export type Story = {
  slug: string;
  initiative: InitiativeId;
  /* Series name and path, when the story belongs to a named series. */
  series?: string;
  seriesSlug?: string;
  seriesOrder?: number;
  /* Short format label shown beside the initiative, e.g. "Project story". */
  format: string;
  /* Editorial topic used by the Explore Journal filters. */
  topic: string;
  title: string;
  subtitle: string;
  excerpt: string;
  /* Illustrative byline. Every author name in this mockup is fictional. */
  author: string;
  publishedAt: string;
  readingMinutes: number;
  verdict?: Verdict;
  claim?: string;
  visual: StoryVisual;
  body: StoryBlock[];
  editorialNote?: string;
  preview?: StoryPreview;
  references: StoryReference[];
};

export const verdictGuide: { verdict: Verdict; meaning: string }[] = [
  {
    verdict: "Myth",
    meaning: "The claim conflicts with the available evidence.",
  },
  {
    verdict: "True",
    meaning: "The claim holds up as stated, with little need for qualification.",
  },
  {
    verdict: "Partly true",
    meaning: "A real fact sits inside the claim, but the claim overstates it.",
  },
  {
    verdict: "Misleading",
    meaning: "The claim contains accurate pieces but points the reader to a false conclusion.",
  },
  {
    verdict: "Context-dependent",
    meaning: "The answer changes with the person, setting or definition. No single rule fits all.",
  },
];

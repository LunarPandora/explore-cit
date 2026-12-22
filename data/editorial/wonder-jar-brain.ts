import type { Story } from "./types";

export const brainStory: Story = {
  slug: "ten-percent-brain-myth",
  initiative: "wonder-space",
  series: "Wonder Jar — Myth or Not",
  seriesSlug: "wonder-jar",
  seriesOrder: 1,
  format: "Full article",
  topic: "Science",
  title: "Do humans really use only 10% of their brain?",
  subtitle:
    "The 10-percent myth has survived a century of neuroscience. The evidence tells a more interesting story: your brain is never switched off, only allocated.",
  excerpt:
    "A claim so tidy it feels true: most of us supposedly leave 90 percent of our brain unused. Look at what brain imaging has actually found, and why the myth is so hard to retire.",
  author: "Nadia Prameswari",
  publishedAt: "2026-12-19",
  readingMinutes: 6,
  verdict: "Myth",
  claim: "Humans use only 10 percent of their brains. The other 90 percent sits idle, waiting to be unlocked.",
  visual: {
    kind: "photo",
    src: "/photos/laboratory-class.jpg",
    alt: "A lecturer and students in white lab coats talking around a laboratory bench at Calvin Institute of Technology.",
    caption:
      "Illustrative image: a laboratory class at Calvin Institute of Technology. The photograph is not part of the research described in this article.",
  },
  body: [
    {
      type: "paragraph",
      text: "The claim arrives early and stays. It appears in films, in advertisements and in motivational speeches, usually with the same promise attached: inside your head sits a vast unused reserve, and the right technique could switch it on. The number is memorable. The implication is flattering. And almost none of it is true.",
    },
    {
      type: "paragraph",
      text: "That does not mean the question behind the myth is silly. It is worth asking how much of the brain we use, and what it would even mean to use more. The answer turns out to be more useful than the slogan.",
    },
    { type: "heading", id: "myth-with-a-head-start", text: "A myth with a head start" },
    {
      type: "paragraph",
      text: "Popular myths rarely survive because they are good science. They survive because they are easy to repeat and hard to picture otherwise. The idea of an unused 90 percent fits neatly into a culture that likes hidden potential: a locked room, a switch, a secret waiting for the right key.",
    },
    {
      type: "paragraph",
      text: "Neuroscience tells a less cinematic story. Brain imaging studies show that many regions of the brain are active during even simple tasks. Different networks take the lead at different moments, but the idea of a silent majority sitting out the day does not match what scanners record.",
    },
    {
      type: "facts",
      title: "What the evidence actually describes",
      note: "Illustrative graphic: Explore Calvin editorial. Points summarise the sources listed at the end of this article.",
      items: [
        { label: "Across a day", value: "All regions are used" },
        { label: "Moment to moment", value: "Different networks lead" },
        { label: "The “unused” part", value: "Nothing sits idle" },
      ],
    },
    { type: "heading", id: "why-it-feels-true", text: "Why it feels true" },
    {
      type: "paragraph",
      text: "Part of the myth's pull is that it mistakes efficiency for absence. When you read a sentence, some circuits are busy with language while others are busy with memory, attention or the feeling of the chair beneath you. Not every cell fires at once. If you only notice the busy part, the quiet part can look unused.",
    },
    {
      type: "paragraph",
      text: "Brain imaging shows the same picture from another angle. A given activity does not light up one tidy drawer of the brain. It recruits a set of areas working together, while other areas adjust or hold back. Activity moves around. The organ is not divided into a worker and a crowd of spectators.",
    },
    {
      type: "callout",
      title: "The accurate version",
      text: "People use all of their brain over time, though not every region or cell is active at the same moment. That is not a minor correction. It changes the question from “how do I unlock the rest?” to “how do I support the whole system?”",
    },
    { type: "heading", id: "what-the-evidence-shows", text: "What the evidence shows" },
    {
      type: "paragraph",
      text: "BrainFacts, published by the Society for Neuroscience, puts it plainly: fMRI scans show several brain areas at work during a given activity, and the whole brain is not active all at once. Harvard Health reaches the same conclusion from the clinical side. Brain scans show that people regularly use all of the brain, with activity shifting according to the task.",
    },
    {
      type: "paragraph",
      text: "That leaves no room for a dormant 90 percent. It also explains why the myth can sound scientific while saying something unscientific. The language of percentages imports the authority of measurement into a claim that measurement does not support.",
    },
    { type: "heading", id: "why-it-is-worth-retiring", text: "Why the myth is worth retiring" },
    {
      type: "paragraph",
      text: "There is a practical cost to the story. If most of your brain is supposedly asleep, then ordinary difficulty can feel like evidence that you have not found the secret technique yet. Learning becomes a hunt for a trick rather than what it usually is: practice, feedback, rest and time.",
    },
    {
      type: "paragraph",
      text: "A more honest picture is also more generous. Your brain is already working hard. Effort, attention and sleep all matter, and none of them is about reaching the end of a percentage. The question is not how much brain you use. It is what you ask it to do, and what conditions help it do that well.",
    },
    {
      type: "verdict",
      verdict: "Myth",
      title: "Verdict: Myth",
      text: "The claim that humans use only 10 percent of their brains is not supported by brain imaging or clinical observation. The brain uses all of its regions over time, though not every region is equally active at once.",
    },
  ],
  editorialNote:
    "Myths are rarely pure inventions. The 10-percent claim borrows the language of science to say something appealing about hidden potential. This series does not set out to debunk for its own sake. It asks what a familiar claim gets right, where it slips, and what a better explanation offers instead.",
  references: [
    {
      title: "Brain space",
      source: "Harvard Health",
      url: "https://www.health.harvard.edu/mind-and-mood/you-dont-say-brain-space",
      note: "Brain scans show that people regularly use all of the brain; activity varies with the task.",
    },
    {
      title: "Do you only use 10 percent of your brain?",
      source: "BrainFacts, Society for Neuroscience",
      url: "https://www.brainfacts.org/Thinking-Sensing-and-Behaving/Thinking-and-Awareness/2010/10-Percent-Myth",
      note: "fMRI shows several brain areas are at work for a given activity; the whole brain is not active at once.",
    },
  ],
};

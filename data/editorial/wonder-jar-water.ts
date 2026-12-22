import type { Story } from "./types";

export const waterStory: Story = {
  slug: "eight-glasses-of-water",
  initiative: "wonder-space",
  series: "Wonder Jar — Myth or Not",
  seriesSlug: "wonder-jar",
  seriesOrder: 6,
  format: "Full article",
  topic: "Health",
  title: "Eight glasses a day: how a rule of thumb became a rule",
  subtitle:
    "The advice is simple, memorable and usually harmless. It is also not a universal requirement. Nutrition guidance tells a looser, more personal story.",
  excerpt:
    "Eight glasses of water a day is the health tip everyone knows. Official guidance sets no single number for everyone, counts water in food and other drinks, and asks a more personal question.",
  author: "Sari Wulandari",
  publishedAt: "2026-12-05",
  readingMinutes: 5,
  verdict: "Context-dependent",
  claim: "Everyone must drink eight glasses of water every day to stay healthy.",
  visual: {
    kind: "type",
    display: "8×",
    kicker: "Glasses a day?",
    tone: "maroon",
    caption:
      "Typographic illustration: Explore Calvin editorial. The glass count shown is the claim under review, not a prescription.",
  },
  body: [
    {
      type: "paragraph",
      text: "Few health rules travel as easily as this one. Eight glasses of water a day. It is easy to say, easy to count and easy to picture on a desk. The trouble is not that it is dangerous. The trouble is that it treats a flexible human need as a fixed number on a wall chart.",
    },
    {
      type: "paragraph",
      text: "Water is essential. Nobody is arguing otherwise. What nutrition agencies and clinicians describe is a range of needs, shaped by body size, activity, climate, food and health. Eight glasses may suit one person on one day. It is not a universal minimum for everyone.",
    },
    {
      type: "facts",
      title: "Adequate intake, not a rule for plain water",
      note: "Illustrative graphic: Explore Calvin editorial. Figures are total-water adequate intakes from the National Academies for adults aged 19–30; they include water from food and all beverages and are not a specific requirement.",
      items: [
        { label: "Men, 19–30", value: "3.7 L a day" },
        { label: "Women, 19–30", value: "2.7 L a day" },
        { label: "What counts", value: "Food and all drinks" },
      ],
    },
    { type: "heading", id: "what-guidance-actually-says", text: "What guidance actually says" },
    {
      type: "paragraph",
      text: "The National Academies publish dietary reference intakes for water. Their figures describe total water intake: the water you get from food and from every beverage, not only from glasses of plain water. The recommended intake is an adequate amount for a healthy population, not a strict daily target that every person must hit.",
    },
    {
      type: "paragraph",
      text: "Harvard Health and the Mayo Clinic come at the same point from the advice side. Both note that there is no single formula that fits everyone. Mayo Clinic lists factors such as exercise, weather, pregnancy and illness as reasons needs change. Harvard Health suggests that eight glasses may be unnecessary for most people, since ordinary food and drinks contribute to daily intake.",
    },
    {
      type: "callout",
      title: "A useful shift",
      text: "Move the question from “did you finish your eight glasses?” to “what does your body need today?” It is a less tidy rule and a more honest one.",
    },
    { type: "heading", id: "where-the-rule-helps", text: "Where the rule helps" },
    {
      type: "paragraph",
      text: "The eight-glass advice is not useless. For people who forget to drink, especially in hot weather or during activity, a simple cue can be better than no cue at all. Water is also a sensible default drink where it is clean and available. A rule of thumb can nudge a person toward a better habit without pretending to be a law of biology.",
    },
    {
      type: "paragraph",
      text: "But a cue is different from a universal requirement. Drinking more water is not automatically better. People with certain heart, kidney or liver conditions may be told to limit fluid intake. Endurance athletes and people who work in high heat may need replacement electrolytes as well as water. Those situations belong with a health professional, not a chart.",
    },
    { type: "heading", id: "context-is-not-a-dodge", text: "Why “context-dependent” is not a dodge" },
    {
      type: "paragraph",
      text: "Saying “it depends” can sound like an escape from giving an answer. Here it is the answer. The evidence describes needs that change with the person and the setting, while the myth promises one number for everyone. The accurate claim is narrower and more useful: drink to meet your needs, with water as a good default, and get advice when your health or circumstances change the picture.",
    },
    {
      type: "verdict",
      verdict: "Context-dependent",
      title: "Verdict: Context-dependent",
      text: "Eight glasses a day is not a universal requirement. National Academies figures describe total water intake from food and all drinks, and guidance from Harvard Health and Mayo Clinic stresses that needs vary. The fixed rule works as a reminder for some people, not as a standard for everyone.",
    },
  ],
  editorialNote:
    "This article describes general guidance and is not medical advice. Fluid needs change with health conditions, pregnancy, medication, activity and climate. Ask a qualified clinician about your own situation if you are unsure how much you should drink.",
  references: [
    {
      title: "Dietary Reference Intakes for Water, Potassium, Sodium, Chloride, and Sulfate, Chapter 2",
      source: "National Academies",
      url: "https://www.nationalacademies.org/read/10925/chapter/2",
      note: "Sets adequate intakes for total water, including food and all beverages; adults aged 19–30: 3.7 L a day for men and 2.7 L a day for women.",
    },
    {
      title: "The “8 glasses per day” rule",
      source: "Harvard Health",
      url: "https://www.health.harvard.edu/digestive-health/the-8-glasses-per-day-rule",
      note: "Eight glasses may be unnecessary for most people; food and ordinary drinks contribute to intake.",
    },
    {
      title: "Water: How much should you drink every day?",
      source: "Mayo Clinic",
      url: "https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/water/art-20044256",
      note: "No single formula fits everyone; cited intake includes water from food and other beverages, and needs vary.",
    },
  ],
};

import type { Story } from "./types";

export const lightningStory: Story = {
  slug: "lightning-same-place-twice",
  initiative: "wonder-space",
  series: "Wonder Jar — Myth or Not",
  seriesSlug: "wonder-jar",
  seriesOrder: 4,
  format: "Full article",
  topic: "Science",
  title: "Lightning, the Empire State Building, and the myth of the second strike",
  subtitle:
    "Tall buildings do not wait for a once-in-a-lifetime flash. The record turns an old saying into a puzzle about how lightning finds its path to the ground.",
  excerpt:
    "“Lightning never strikes the same place twice” is a comforting line, until you check the record of the tallest buildings in a storm belt. What repeat strikes reveal about how lightning actually behaves.",
  author: "Raka Mahendra",
  publishedAt: "2026-12-12",
  readingMinutes: 5,
  verdict: "Myth",
  claim: "Lightning never strikes the same place twice.",
  visual: {
    kind: "type",
    display: "×25",
    kicker: "Repeat strikes",
    tone: "navy",
    caption:
      "Typographic illustration: Explore Calvin editorial. The figure refers to the Empire State Building estimate cited below; no photograph is used for this story.",
  },
  body: [
    {
      type: "paragraph",
      text: "The saying is usually offered as consolation. After a near miss, someone will say it: lightning never strikes the same place twice. It sounds like a law of nature. It is closer to a wish, and a quick look at the weather record shows why.",
    },
    {
      type: "paragraph",
      text: "The Empire State Building is the classic counter-example. Tall, isolated and standing in a storm-prone city, it attracts lightning again and again. Federal weather agencies put the annual number in the low twenties to mid-twenties, and note that the building does not run out of luck.",
    },
    {
      type: "facts",
      title: "A strike record, not a one-off",
      note: "Illustrative graphic: Explore Calvin editorial. Figures come from NOAA and the National Weather Service; the two published estimates differ slightly.",
      items: [
        { label: "Empire State Building, NOAA", value: "About 25 a year" },
        { label: "Empire State Building, NWS", value: "About 23 a year" },
        { label: "Common feature of repeat targets", value: "Tall and exposed" },
      ],
    },
    { type: "heading", id: "how-a-repeat-strike-happens", text: "How a repeat strike happens" },
    {
      type: "paragraph",
      text: "Lightning does not search for a new destination each time. It follows the easiest path through the air between a charged cloud and the ground. A tall structure starts that path more easily than flat ground, because it reaches closer to the charge at the bottom of the cloud.",
    },
    {
      type: "paragraph",
      text: "The National Severe Storms Laboratory explains that tall objects are more likely to form the upward channel that connects with a lightning flash. In other words, a skyscraper is not just accidentally hit. Its height helps create the conditions for the next strike as well as this one.",
    },
    {
      type: "paragraph",
      text: "The same logic works against the saying from the other direction. Even if a particular open patch of grass is unlikely to be hit twice in a row, the risk is not zero. The probability is not a rule that the second strike is forbidden.",
    },
    { type: "heading", id: "why-the-saying-survives", text: "Why the saying survives" },
    {
      type: "paragraph",
      text: "Like many myths, the phrase carries a piece of practical wisdom in its pocket. It is true that lightning often follows the conditions around a tall object, which is why you should not shelter under a lone tree or stay on an exposed ridge. But the reasoning is statistical, not magical. Risk can be small without being absent.",
    },
    {
      type: "callout",
      title: "The part worth keeping",
      text: "The saying is wrong about the record, but its practical advice still points the right way: high, isolated and exposed places are more dangerous in a storm. Move to shelter. The rule is not about a place getting only one turn.",
    },
    { type: "heading", id: "what-to-take-from-it", text: "What to take from it" },
    {
      type: "paragraph",
      text: "Repeated strikes are ordinary enough to be counted. The Empire State Building is the tidiest example because someone has been keeping score. NOAA and the National Weather Service each publish figures in the low twenties to mid-twenties per year, and both use the building as a teaching case.",
    },
    {
      type: "paragraph",
      text: "So the saying fails as a fact and survives as a habit. It tells us to think twice about standing where lightning has been. A better version would be blunter: lightning can strike the same place again, so take shelter the same way both times.",
    },
    {
      type: "verdict",
      verdict: "Myth",
      title: "Verdict: Myth",
      text: "Lightning can strike the same place repeatedly. Tall, exposed structures such as the Empire State Building are struck many times a year. The belief that a place cannot be hit twice is not accurate.",
    },
  ],
  editorialNote:
    "Different agencies report slightly different annual averages for the Empire State Building. NOAA gives about 25 strikes per year; the National Weather Service cites about 23. The difference does not change the point: repeat strikes are common and well documented.",
  references: [
    {
      title: "5 striking facts versus myths about lightning you should know",
      source: "NOAA",
      url: "https://www.noaa.gov/stories/5-striking-facts-versus-myths-about-lightning-you-should-know",
      note: "Lightning can strike the same place repeatedly; cites about 25 strikes per year at the Empire State Building.",
    },
    {
      title: "Lightning FAQ",
      source: "NOAA National Severe Storms Laboratory",
      url: "https://www.nssl.noaa.gov/education/svrwx101/lightning/faq",
      note: "Repeat strikes occur; tall objects are more likely to form the upward channel.",
    },
    {
      title: "Lightning Myths",
      source: "National Weather Service",
      url: "https://www.weather.gov/safety/lightning-myths",
      note: "Tall, isolated objects are struck repeatedly; gives an Empire State Building average of about 23 strikes a year.",
    },
  ],
};

import type { Story } from "./types";

export const shavingStory: Story = {
  slug: "shaving-hair-thicker",
  initiative: "wonder-space",
  series: "Wonder Jar — Myth or Not",
  seriesSlug: "wonder-jar",
  seriesOrder: 2,
  format: "Preview",
  topic: "Health",
  title: "The stubble effect: does shaving make hair grow back thicker?",
  subtitle:
    "A blunt cut can feel coarser. That feeling is real. The conclusion people draw from it is where the story gets interesting.",
  excerpt:
    "Shave, and the next hair seems darker and thicker. Dermatology guidance points to the cut tip, not a changed follicle. A preview of the full Wonder Jar investigation.",
  author: "Nadia Prameswari",
  publishedAt: "2026-12-15",
  readingMinutes: 3,
  verdict: "Myth",
  claim: "Shaving makes hair grow back thicker, darker and faster.",
  preview: {
    label: "Article preview",
    note: "This is an abbreviated preview for the design mockup. The full Wonder Jar article will include the mechanism, the evidence and a verdict, written in the same structure as the other developed stories in this series.",
    planned: [
      "What shaving physically does to a hair shaft",
      "Why regrowth can feel coarser without becoming thicker",
      "What clinical guidance and studies report",
      "A careful verdict and a note on when hair changes are worth checking",
    ],
  },
  visual: {
    kind: "type",
    display: "Stubble?",
    kicker: "Grooming",
    tone: "ink",
    caption:
      "Typographic illustration: Explore Calvin editorial. No photograph is used for this preview.",
  },
  body: [
    {
      type: "paragraph",
      text: "The observation feels undeniable. Shave a patch of skin, wait a few days, and the returning hair seems to have changed. It looks darker. It feels rougher. The same face, the same arm, a different crop. It is easy to see why generations of people have concluded that the razor did something to the follicle.",
    },
    {
      type: "paragraph",
      text: "The full article will separate what happens at the skin surface from what happens beneath it. Mayo Clinic and the American Academy of Family Physicians both state that shaving does not change hair thickness, colour or growth rate. A blunt cut tip can make the emerging hair feel stubbly, which is a different claim from thicker regrowth.",
    },
    {
      type: "preview",
      label: "Article preview",
      text: "This is an abbreviated preview for the design mockup. The full Wonder Jar article will include the mechanism, the evidence and a verdict, written in the same structure as the other developed stories in this series.",
      planned: [
        "What shaving physically does to a hair shaft",
        "Why regrowth can feel coarser without becoming thicker",
        "What clinical guidance and studies report",
        "A careful verdict and a note on when hair changes are worth checking",
      ],
    },
  ],
  references: [
    {
      title: "Shaving hair: Does shaved hair grow back thicker?",
      source: "Mayo Clinic",
      url: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/expert-answers/hair-removal/faq-20058427",
      note: "Shaving does not change hair thickness, colour or growth rate; the blunt cut tip can feel stubbly.",
    },
    {
      title: "Removal of Unwanted Facial Hair",
      source: "American Academy of Family Physicians",
      url: "https://www.aafp.org/pubs/afp/issues/2002/1115/p1907.html",
      note: "Shaving does not change thickness or growth rate; the cut edge may make hair appear thicker.",
    },
  ],
};

export const tongueStory: Story = {
  slug: "tongue-taste-map",
  initiative: "wonder-space",
  series: "Wonder Jar — Myth or Not",
  seriesSlug: "wonder-jar",
  seriesOrder: 3,
  format: "Preview",
  topic: "Science",
  title: "The tongue map: a useful diagram that got the wrong job",
  subtitle:
    "Sweet at the tip, bitter at the back? The familiar map is not pure fiction, but it turns small differences in sensitivity into hard borders.",
  excerpt:
    "A school diagram divided the tongue into tidy taste zones. Real taste buds tell a messier, more distributed story. A preview of the next Wonder Jar inquiry.",
  author: "Nadia Prameswari",
  publishedAt: "2026-12-10",
  readingMinutes: 3,
  verdict: "Misleading",
  claim: "Different parts of the tongue detect different tastes: sweet at the tip, sour at the sides, bitter at the back.",
  preview: {
    label: "Article preview",
    note: "This preview introduces the claim and the direction of the inquiry. The full article will trace the map, the biology of taste buds and the difference between a useful simplification and a misleading one.",
    planned: [
      "How the tongue map entered classrooms",
      "What taste buds actually detect across the tongue",
      "Where the idea of regional sensitivity comes from",
      "Why “misleading” fits better than “myth”",
    ],
  },
  visual: {
    kind: "type",
    display: "5 tastes",
    kicker: "Tongue map",
    tone: "paper2",
    caption:
      "Typographic illustration: Explore Calvin editorial. The five basic tastes are sweet, sour, salty, bitter and savoury. No photograph is used for this preview.",
  },
  body: [
    {
      type: "paragraph",
      text: "Many people first meet the tongue map in a biology lesson: a neat outline with four zones, each assigned a basic taste. Sweet sits at the front, bitter waits at the back, and lunch is divided into districts. The map is memorable because it makes a complicated sense look orderly.",
    },
    {
      type: "paragraph",
      text: "The trouble is that the borders are not real. Research on taste reception describes taste buds across the oral regions that contain cells responding to all five basic taste modalities. Sensitivity does vary a little by area, which may be where the diagram came from. A small difference is not a fence.",
    },
    {
      type: "preview",
      label: "Article preview",
      text: "This preview introduces the claim and the direction of the inquiry. The full article will trace the map, the biology of taste buds and the difference between a useful simplification and a misleading one.",
      planned: [
        "How the tongue map entered classrooms",
        "What taste buds actually detect across the tongue",
        "Where the idea of regional sensitivity comes from",
        "Why “misleading” fits better than “myth”",
      ],
    },
  ],
  references: [
    {
      title: "How does our sense of taste work?",
      source: "NCBI Bookshelf / IQWiG",
      url: "https://www.ncbi.nlm.nih.gov/books/NBK279408/",
      note: "Sweet, sour, salty, bitter and savoury can be sensed by all parts of the tongue, though sensitivity varies somewhat by region.",
    },
    {
      title: "Do Different Parts of the Tongue Taste Different Things?",
      source: "BrainFacts, Society for Neuroscience",
      url: "https://www.brainfacts.org/Thinking-Sensing-and-Behaving/Taste/2018/Do-Different-Parts-of-the-Tongue-Taste-Different-Things-010319",
      note: "Taste-detecting regions of the tongue respond to all five tastes; regional sensitivity differences are small.",
    },
  ],
};

export const greatWallStory: Story = {
  slug: "great-wall-visible-from-space",
  initiative: "wonder-space",
  series: "Wonder Jar — Myth or Not",
  seriesSlug: "wonder-jar",
  seriesOrder: 5,
  format: "Preview",
  topic: "Science",
  title: "Can you see the Great Wall of China from space?",
  subtitle:
    "The claim survives because space is big, the Wall is long, and the question hides a second one: who is looking, and with what?",
  excerpt:
    "One of the most repeated space facts in the world is also one of the most qualified. The answer depends on the height, the eye and the instrument. A preview of the next Wonder Jar inquiry.",
  author: "Raka Mahendra",
  publishedAt: "2026-12-08",
  readingMinutes: 3,
  verdict: "Misleading",
  claim: "The Great Wall of China is the only man-made object visible from space.",
  preview: {
    label: "Article preview",
    note: "This preview sets up the claim and the key distinction. The full article will compare unaided sight, photography and radar, and explain why “misleading” fits better than a simple no.",
    planned: [
      "What astronauts reported when looking for the Wall",
      "The difference between seeing, photographing and radar imaging",
      "Why the “only man-made object” part does not hold",
      "A verdict that keeps the useful nuance",
    ],
  },
  visual: {
    kind: "type",
    display: "Orbit",
    kicker: "View from space",
    tone: "gold",
    caption:
      "Typographic illustration: Explore Calvin editorial. No photograph is used for this preview.",
  },
  body: [
    {
      type: "paragraph",
      text: "It is a staple of trivia nights and primary-school textbooks: the Great Wall is so large that astronauts can see it from orbit. The claim has a satisfying shape. A huge construction, a tiny planet, a human eye in space. It is also mostly wrong, and the way it is wrong is more interesting than the slogan.",
    },
    {
      type: "paragraph",
      text: "NASA's Johnson Space Center notes that the Wall is not visible to the naked eye from orbit and cites astronaut Yang Liwei's inability to see it. High-resolution photographs and radar imagery can capture sections under suitable conditions. So the accurate answer depends on what “visible” means: unaided, from low Earth orbit, through a camera, or from the Moon.",
    },
    {
      type: "preview",
      label: "Article preview",
      text: "This preview sets up the claim and the key distinction. The full article will compare unaided sight, photography and radar, and explain why “misleading” fits better than a simple no.",
      planned: [
        "What astronauts reported when looking for the Wall",
        "The difference between seeing, photographing and radar imaging",
        "Why the “only man-made object” part does not hold",
        "A verdict that keeps the useful nuance",
      ],
    },
  ],
  references: [
    {
      title: "FAQ: Is the Great Wall of China visible from space?",
      source: "NASA Johnson Space Center",
      url: "https://eol.jsc.nasa.gov/faq",
      note: "The Wall is not visible to the naked eye from orbit; cites Yang Liwei, and notes some astronaut photographs can show sections.",
    },
    {
      title: "China's Wall Less Great in View from Space",
      source: "NASA",
      url: "https://www.nasa.gov/wp-content/uploads/static/history/PDFs/great_wall_less_great_from_space.pdf?download=1",
      note: "The Wall is generally difficult to see unaided in low Earth orbit, but small sections appear in photographs and radar imagery.",
    },
  ],
};

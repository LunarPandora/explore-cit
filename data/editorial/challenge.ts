import type { Story } from "./types";

export const challengeStory: Story = {
  slug: "challenge-claim-on-the-wall",
  initiative: "challenge-accepted",
  format: "Interactive preview",
  topic: "Thinking",
  title: "Challenge 01: The claim on the wall",
  subtitle:
    "A preview of how Challenge Accepted! turns a familiar saying into an invitation to think. Read the setup, choose your first move, and see what each choice opens.",
  excerpt:
    "A poster says lightning never strikes the same place twice. A friend shrugs. What do you do first: check the record, question the words, or ask who benefits from the story? An interactive preview of the challenge format.",
  author: "Bima Prasetyo",
  publishedAt: "2026-12-11",
  readingMinutes: 3,
  visual: {
    kind: "type",
    display: "01",
    kicker: "Challenge Accepted!",
    tone: "maroon",
    caption:
      "Typographic illustration: Explore Calvin editorial. No photograph is used for this preview.",
  },
  body: [
    {
      type: "paragraph",
      text: "Challenges are not quizzes with a prize at the end. A good challenge gives you a question worth staying with, a move to try, and a reason to compare your thinking with someone else's. This preview shows how the format works. The challenge below is fully playable on this page; it does not send or store any answers.",
    },
    { type: "heading", id: "the-setup", text: "The setup" },
    {
      type: "paragraph",
      text: "You are walking down a corridor at the end of the school day. A poster on the noticeboard reads: “Lightning never strikes the same place twice.” A friend next to you shrugs. “It's just a saying,” they say. You have five minutes and a phone with a search bar. What is the most useful first move?",
    },
    { type: "challenge" },
    { type: "heading", id: "why-this-kind-of-challenge", text: "Why this kind of challenge" },
    {
      type: "paragraph",
      text: "A simple quiz would ask “true or false?” and score you. A Challenge Accepted! prompt is built differently. It asks you to choose a move, then shows what that move makes visible. The aim is not to guess the editor's answer. It is to practise noticing how a question is framed.",
    },
    {
      type: "list",
      ordered: true,
      title: "How the full challenge could run",
      items: [
        "Read the setup and choose one first move. Every move is a legitimate way into the question.",
        "Compare your reasoning with a short note from the editors, then try a second move to see what changes.",
        "Bring a question of your own from your school, home or neighbourhood. The best challenges often come from readers.",
      ],
    },
    {
      type: "links",
      title: "Real CIT pages for the wider conversation",
      items: [
        {
          label: "News",
          href: "https://calvin.ac.id/news-events-2-3/",
          note: "What the institution has published.",
          external: true,
        },
        {
          label: "Events",
          href: "https://calvin.ac.id/news-events-2-2/",
          note: "What is coming up at Calvin Institute of Technology.",
          external: true,
        },
        {
          label: "Gallery",
          href: "https://calvin.ac.id/gallery/",
          note: "Photographs from events and gatherings.",
          external: true,
        },
      ],
    },
  ],
  editorialNote:
    "This is an illustrative interactive preview created for the Explore Calvin design mockup. The challenge prompt is original sample content. It does not collect responses, and it is not an official CIT activity. The linked pages are real destinations on calvin.ac.id.",
  references: [
    {
      title: "News",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/news-events-2-3/",
      note: "Official news page.",
    },
    {
      title: "Events",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/news-events-2-2/",
      note: "Official events page.",
    },
  ],
};

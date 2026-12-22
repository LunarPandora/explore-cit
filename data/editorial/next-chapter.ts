import type { Story } from "./types";

export const nextChapterStory: Story = {
  slug: "choosing-your-next-chapter",
  initiative: "next-chapter",
  format: "Field guide",
  topic: "Guidance",
  title: "You do not need a five-year plan yet",
  subtitle:
    "Choosing a pathway is less like picking a single door and more like learning what kind of problem you like to stay with. A practical guide to exploring before deciding.",
  excerpt:
    "“What do you want to do with your life?” is a hard question to answer at seventeen. A gentler and more useful approach: notice what holds your attention, test it in small ways, then choose your next step.",
  author: "Dewi Anggraini",
  publishedAt: "2026-12-14",
  readingMinutes: 5,
  visual: {
    kind: "photo",
    src: "/photos/menara-calvin-steps.jpg",
    alt: "The globe sculpture and the CIT tower at Menara Calvin, seen from the steps.",
    caption:
      "The globe sculpture at Menara Calvin, Jakarta. Photo: Calvin Institute of Technology. The article is an illustrative field guide, not an official admissions statement.",
  },
  body: [
    {
      type: "paragraph",
      text: "Somewhere around the end of secondary school, someone asks the question. What do you want to do? It sounds simple. It arrives with a deadline, a form and the feeling that everyone else already knows. This guide is written for anyone who does not.",
    },
    {
      type: "paragraph",
      text: "A five-year plan is not the price of admission. It is much more useful to start with what you already notice: the subjects you read past the homework, the tasks that make you lose track of time, and the problems you keep turning over after class. Those are clues, not commitments.",
    },
    { type: "heading", id: "start-with-attention", text: "Start with what holds your attention" },
    {
      type: "paragraph",
      text: "Interest is often quieter than passion. You may not feel a lightning bolt. You may simply find that you are the person who stays behind to finish a drawing, debug a line of code or ask a teacher a follow-up question. Pay attention to that. A path can grow from a habit of noticing.",
    },
    {
      type: "list",
      ordered: true,
      title: "Three low-stakes experiments to try this month",
      items: [
        "Follow one question for a week. Write down what you notice, read one article, and tell a friend what surprised you.",
        "Talk to someone who works near the field. Ask what an ordinary Tuesday looks like, not only what the job title is.",
        "Try a small making task: a short analysis, a sketch, a repair, a lesson taught to a younger student. Doing a little is better than deciding a lot.",
      ],
    },
    { type: "heading", id: "look-for-a-field", text: "Look for a field, not just a job title" },
    {
      type: "paragraph",
      text: "Job titles change faster than the problems they are built around. Focus on how you like to work. Do you like to build and test? To explain? To arrange? To care for people? To ask why? The same interest often travels into several callings.",
    },
    {
      type: "callout",
      title: "A better question than “what will I be?”",
      text: "What do I want to get better at over the next few years? It leaves room for discovery. It also turns a decision into the first step of a longer conversation.",
    },
    { type: "heading", id: "how-to-read-a-programme", text: "How to read a programme page" },
    {
      type: "paragraph",
      text: "When you open a programme description, look for the questions it invites: what is studied, how it is studied, and what a graduate can do next. Read the course maps slowly. Notice which titles make you curious and which ones feel heavy for no clear reason. A programme is not a promise; it is a structure of opportunities.",
    },
    {
      type: "paragraph",
      text: "Calvin Institute of Technology publishes its programme list and curriculum information on calvin.ac.id. The real pages below are a sensible place to start, whatever you decide.",
    },
    {
      type: "links",
      title: "Real CIT pages for exploring a pathway",
      items: [
        {
          label: "Explore Study Programs",
          href: "https://calvin.ac.id/undergraduate-program/",
          note: "All programmes, with their concentrations.",
          external: true,
        },
        {
          label: "Reformed Liberal Arts Curriculum",
          href: "https://calvin.ac.id/rlac-cit/",
          note: "The curriculum across every programme.",
          external: true,
        },
        {
          label: "Schedule a Visit",
          href: "https://cit.to/calvinvisit",
          note: "Book a campus visit.",
          external: true,
        },
        {
          label: "Admissions FAQ",
          href: "https://calvin.ac.id/faq/",
          note: "Answers to admissions questions.",
          external: true,
        },
      ],
    },
    { type: "heading", id: "prepare-do-not-perform", text: "Prepare, do not perform" },
    {
      type: "paragraph",
      text: "Preparation is less impressive than performance and far more useful. Compare requirements carefully. Keep a simple list of deadlines. Ask questions early. Visit a campus if you can, and look at the ordinary places: a classroom, a corridor, a table where students are working. You are allowed to take your time.",
    },
    {
      type: "paragraph",
      text: "Most of all, let your next chapter be a first draft. You will revise it. That is what a draft is for, and what a chapter is.",
    },
  ],
  editorialNote:
    "This field guide is an illustrative editorial sample for the Explore Calvin design mockup. It is not official admissions advice or an institutional claim. The linked CIT pages and visit form are real destinations on calvin.ac.id and cit.to.",
  references: [
    {
      title: "Explore Study Programs",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/undergraduate-program/",
      note: "Official programme list.",
    },
    {
      title: "Reformed Liberal Arts Curriculum",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/rlac-cit/",
      note: "Curriculum overview across programmes.",
    },
    {
      title: "Schedule a Visit",
      source: "Calvin Institute of Technology",
      url: "https://cit.to/calvinvisit",
      note: "Campus visit registration.",
    },
    {
      title: "Admissions FAQ",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/faq/",
      note: "Answers to admission questions.",
    },
  ],
};

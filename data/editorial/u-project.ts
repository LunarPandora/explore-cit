import type { Story } from "./types";

/* Illustrative mock project story. The team, project and outcomes are
   fictional and are labelled as mock content on every page that shows them. */

export const uProjectStory: Story = {
  slug: "project-lontar-notebooks",
  initiative: "u-project",
  format: "Project story",
  topic: "Making",
  title: "The notebook made from yesterday's handouts",
  subtitle:
    "A fictional student team turns a pile of single-sided printouts into something worth keeping, and learns that showing the process is part of the project.",
  excerpt:
    "An illustrative project story: how a mock team of CIT students might document a small making experiment, from the first messy test to the open table where they shared what worked.",
  author: "Bima Prasetyo",
  publishedAt: "2026-12-16",
  readingMinutes: 5,
  visual: {
    kind: "photo",
    src: "/photos/ukm-day.jpg",
    alt: "Students gathered around laptops at a booth during UKM Day at Calvin Institute of Technology.",
    caption:
      "Illustrative image: students at a booth during UKM Day at Calvin Institute of Technology. The project described in this article is fictional mock content. It is not a CIT programme, student achievement or official activity.",
  },
  body: [
    {
      type: "paragraph",
      text: "This is an illustrative project story, written to show how The U Project can present student-led work. The team, the project and the details below are fictional. The campus setting is real; the project is not.",
    },
    {
      type: "paragraph",
      text: "Start with the pile. At the end of a semester, a shared printer tray fills with handouts printed on one side and left blank on the other. In this fictional brief, a small group of students decides not to throw the pile away. They call their experiment Project Lontar and give themselves one question: can waste paper become a notebook someone actually wants to use?",
    },
    { type: "heading", id: "the-brief", text: "The brief" },
    {
      type: "paragraph",
      text: "The project began as a making challenge, not a business plan. The team had no budget, a shared workspace and six weeks. They agreed on three rules: use only materials already on campus, document every attempt, and share the result openly, including the parts that failed.",
    },
    {
      type: "paragraph",
      text: "Those rules shaped the work more than any tool did. The first decision was to treat the project as a story with a beginning and a process, not a finished product with a bow on top. The team kept a shared notebook for sketches, a phone folder for photographs and a simple log of what they tried each week.",
    },
    {
      type: "facts",
      title: "The fictional project at a glance",
      note: "Illustrative graphic: Explore Calvin editorial. All figures describe the fictional mock project and are not institutional data.",
      items: [
        { label: "Duration", value: "Six weeks" },
        { label: "Material tests", value: "Three" },
        { label: "Open table", value: "One afternoon" },
      ],
    },
    { type: "heading", id: "process-notes", text: "Process notes: what the team tried" },
    {
      type: "list",
      ordered: true,
      title: "Three attempts, in order",
      items: [
        "Sort: handouts were sorted by weight and ink coverage. Glossy sheets went to a separate pile because they refused to hold glue.",
        "Bind: the first notebook used too much glue and could not open flat. The second used folded signatures, which took longer but survived a week in a backpack.",
        "Test: friends carried a sample for a week and wrote down what annoyed them. The most common note was that the pages were too busy, so the team added a blank margin before binding.",
      ],
    },
    {
      type: "paragraph",
      text: "None of these steps was glamorous. That is part of the point. A project story can make room for the second attempt, the messy bench and the note that changes the plan. Readers learn how making works when they see the decisions, not only the polished result.",
    },
    {
      type: "callout",
      title: "What the team documented",
      text: "Photographs of each stage, a one-page log per week, and a short interview with the friend who tested the notebook. The documentation took almost as long as the making, and became the most useful part of the project for the next group.",
    },
    { type: "heading", id: "what-changed", text: "What changed" },
    {
      type: "paragraph",
      text: "By the end of the six weeks, the team had a small stack of usable notebooks and a clearer idea of what they would try next. The outcome was modest on purpose. A first project does not need to change the campus. It needs to show something learned, honestly recorded.",
    },
    {
      type: "paragraph",
      text: "The open table mattered more than the stack. Visitors could flip through the failed bindings, read the test notes and try the folding step themselves. Several asked for the instructions. One suggested a way to print the margin guide straight onto the blank side. The project was no longer only the team's.",
    },
    {
      type: "links",
      title: "Campus places that made the fictional project possible",
      items: [
        {
          label: "Student Life",
          href: "https://calvin.ac.id/life-at-calvin/",
          note: "Real CIT page: dormitory, dining hall, chapel and cultural centre on one campus.",
          external: true,
        },
        {
          label: "Facilities and services",
          href: "https://calvin.ac.id/facility-and-services/",
          note: "Real CIT page: Pilgrims Gym, the library and other campus facilities.",
          external: true,
        },
      ],
    },
    {
      type: "paragraph",
      text: "The U Project's editorial aim is to tell stories like this one: a question, a process, a set of outcomes and a reason to share. The next story could be a repair project, an exhibition, a small piece of software or a neighbourhood partnership. What holds them together is not the topic. It is the care taken to show how the work happened.",
    },
  ],
  editorialNote:
    "This is an illustrative project story created for the Explore Calvin design mockup. Project Lontar, its team and its outcomes are fictional and written as an example of editorial storytelling for The U Project. It is not a record of a real Calvin Institute of Technology student project or programme.",
  references: [
    {
      title: "Student Life",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/life-at-calvin/",
      note: "Real CIT page describing campus life.",
    },
    {
      title: "Facilities and services",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/facility-and-services/",
      note: "Real CIT page describing campus facilities.",
    },
  ],
};

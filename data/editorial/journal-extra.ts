import type { Story } from "./types";

/* Additional illustrative stories for the Explore Journal mockup.
   Every story here is sample editorial content. Authors are fictional,
   projects are invented, and no article reports a real CIT achievement,
   student outcome or institutional statistic. Linked CIT pages are real. */

export const repairTableStory: Story = {
  slug: "repair-table-broken-kettle",
  initiative: "u-project",
  format: "Project story",
  topic: "Making",
  title: "The repair table: what a broken kettle can teach a maker",
  subtitle:
    "A fictional campus making project sets up three tables, a box of tools and an open invitation. Most of the learning happens before anything is fixed.",
  excerpt:
    "What happens when a mock team of CIT students invites people to bring broken things to a table in the campus café? A process story about slow diagnosis, spare parts and the quiet value of a second look.",
  author: "Bima Prasetyo",
  publishedAt: "2026-12-13",
  readingMinutes: 4,
  visual: {
    kind: "photo",
    src: "/photos/pilgrims-cafe.jpg",
    alt: "Students sitting around a table with a laptop and drinks at Pilgrims Café on the Calvin Institute of Technology campus.",
  },
  body: [
    {
      type: "paragraph",
      text: "This is an illustrative project story for The U Project. The team, the repair table and the outcomes below are fictional, written to show how a making project can be told. The campus café setting is real; the project is not.",
    },
    {
      type: "paragraph",
      text: "In the fictional brief, the idea starts with a dead electric kettle and a question: who on campus knows how to open one? A small group of students decides to find out in public. They book a corner of the campus café for one afternoon, carry in three folding tables and a box of borrowed tools, and put up a handwritten sign: “Bring something broken. We will look at it together.”",
    },
    {
      type: "heading",
      id: "ask-what-changed",
      text: "Start by asking what changed",
    },
    {
      type: "paragraph",
      text: "The first lesson arrives before any screwdriver does. People describe a fault by its conclusion: it is dead, it leaks, it never heats up. The team learns to ask for the story instead. When did it last work? What changed just before it stopped? Has anyone tried to fix it already? The questions take time, and they narrow the problem faster than guessing does.",
    },
    {
      type: "list",
      ordered: true,
      title: "What the fictional team kept on each table",
      items: [
        "Intake table: name the object, describe the symptom, and decide together whether to open it at all.",
        "Work table: basic tools, a multimeter, a lamp and a notebook for every step. Photograph each stage before taking something apart.",
        "Waiting table: a place to sit, talk and decide whether to keep going. Not every object leaves fixed, and that belongs in the record too.",
      ],
    },
    {
      type: "callout",
      title: "The rule that made the project work",
      text: "Nothing was opened without the owner watching. It slowed everything down, and it made the process shareable. The person who brought the kettle learned where the fuse sat; the team learned to explain each move out loud.",
    },
    {
      type: "heading",
      id: "what-they-would-change",
      text: "What the team would do differently",
    },
    {
      type: "paragraph",
      text: "By the end of the afternoon, the fictional team has a working kettle, two lamps still waiting for parts and a notebook full of small surprises. Their own review is blunt: they needed a way to keep screws in order, a clearer system for labelling spare parts, and a short slip for every visitor that names the next step. None of those fixes is dramatic. All of them make the next repair table easier to run.",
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
      text: "The point of a project story is not the tidy ending. It is the trail of decisions that leads there. A repair table is a good example for The U Project because it makes each decision visible: the question, the failed test, the part that had to be ordered and the patience to try again.",
    },
  ],
  editorialNote:
    "This is an illustrative project story created for the Explore Calvin design mockup. The repair table, its team and its outcomes are fictional and written as an example of editorial storytelling for The U Project. It is not a record of a real Calvin Institute of Technology student project, programme or activity. The linked pages are real destinations on calvin.ac.id.",
  references: [
    {
      title: "About Repair Café",
      source: "Repair Café International Foundation",
      url: "https://www.repaircafe.org/en/",
      note: "Describes the volunteer repair café idea: people bring broken items and work on repairs together.",
    },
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

export const processJournalStory: Story = {
  slug: "process-journal-reopen",
  initiative: "u-project",
  format: "Field guide",
  topic: "Making",
  title: "A process journal you will actually reopen",
  subtitle:
    "Documentation fails when it becomes homework. A lighter system of three questions, one photo and one line a session keeps the record useful for the next person, including you.",
  excerpt:
    "Most making projects forget what happened between the first idea and the final result. A simple field guide to logging the messy middle so a future reader can learn from it.",
  author: "Bima Prasetyo",
  publishedAt: "2026-11-28",
  readingMinutes: 4,
  visual: {
    kind: "type",
    display: "Log it",
    kicker: "Process notes",
    tone: "paper2",
  },
  body: [
    {
      type: "paragraph",
      text: "A finished project tells you almost nothing about how it was made. By the time the notebook is bound or the model stands on a table, the interesting part is already out of sight: the wrong turns, the materials that did not work and the small remark that changed the plan. A process journal keeps that part in view.",
    },
    {
      type: "paragraph",
      text: "The problem is that “keep a journal” sounds like more work than the project itself. So the system here is deliberately small. It is written for the kind of journal you will actually reopen, not the perfect record you abandon after a week.",
    },
    {
      type: "heading",
      id: "three-questions",
      text: "Three questions, every session",
    },
    {
      type: "list",
      ordered: true,
      title: "Answer these in a few lines after each work session",
      items: [
        "What did we try? One sentence about the action, not the plan. “We folded a second paper signature” is better than “worked on binding”.",
        "What happened? Record the surprise, including the boring one. A sheet that tore, a glue that stayed tacky, a measurement that would not repeat.",
        "What will we try next? Write the next step while the session is still fresh. The next version of your team will thank you for it.",
      ],
    },
    {
      type: "heading",
      id: "one-photo",
      text: "One photo before you change anything",
    },
    {
      type: "paragraph",
      text: "Photograph the bench as it is, not after it has been tidied. Take one frame before a change and one after, if the change is worth it. Name the files by date and one plain word so you can find them later without opening each one. A photo is often the quickest way back into a problem you set aside.",
    },
    {
      type: "callout",
      title: "Keep the log where the work happens",
      text: "A shared note on a phone is fine. So is a clipboard by the tools or a whiteboard that gets photographed at the end of the day. If opening the journal takes more effort than the task, it will not survive the first busy week.",
    },
    {
      type: "heading",
      id: "weekly-review",
      text: "A five-minute review each week",
    },
    {
      type: "paragraph",
      text: "Once a week, read the last few entries together. Mark one decision worth remembering and finish this sentence: “If we started again, we would…” That single line is often the seed of the final story. It turns a pile of notes into advice for the next team.",
    },
    {
      type: "links",
      title: "Campus places where making can happen",
      items: [
        {
          label: "Facilities and services",
          href: "https://calvin.ac.id/facility-and-services/",
          note: "Real CIT page: Pilgrims Gym, the library and other campus facilities.",
          external: true,
        },
        {
          label: "Student Life",
          href: "https://calvin.ac.id/life-at-calvin/",
          note: "Real CIT page: dormitory, dining hall, chapel and cultural centre on one campus.",
          external: true,
        },
      ],
    },
    {
      type: "paragraph",
      text: "The U Project treats the process as part of the story. A journal helps that story stay honest. It also makes the work easier to share: a reader can follow the decisions, not just admire the result.",
    },
  ],
  editorialNote:
    "This field guide is an illustrative editorial sample for the Explore Calvin design mockup. It is not official CIT guidance. The linked pages are real destinations on calvin.ac.id.",
  references: [
    {
      title: "Facilities and services",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/facility-and-services/",
      note: "Real CIT page describing campus facilities.",
    },
    {
      title: "Student Life",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/life-at-calvin/",
      note: "Real CIT page describing campus life.",
    },
  ],
};

export const campusVisitStory: Story = {
  slug: "questions-for-campus-visit",
  initiative: "next-chapter",
  format: "Field guide",
  topic: "Guidance",
  title: "Questions worth asking on a campus visit",
  subtitle:
    "A tour shows you the buildings. The useful answers come from the questions a brochure cannot print. Ask about an ordinary day, the work, and the people around you.",
  excerpt:
    "Before you book a campus visit, look past the schedule. A short field guide to the questions that help you picture your ordinary Tuesday, not just the open house.",
  author: "Dewi Anggraini",
  publishedAt: "2026-12-09",
  readingMinutes: 4,
  visual: {
    kind: "photo",
    src: "/photos/students-forecourt.jpg",
    alt: "Four students sitting on the steps of Menara Calvin with a laptop and books, the globe sculpture behind them.",
  },
  body: [
    {
      type: "paragraph",
      text: "A campus visit usually follows a script: the welcome, the tour route, the closing talk. The script is useful for getting your bearings. It rarely tells you what a week feels like once you are the one carrying the timetable.",
    },
    {
      type: "paragraph",
      text: "The best questions are small and specific. They invite a real answer instead of a slogan. If you can, ask them to more than one person: a student, a member of staff and someone who handles admissions. Compare what you hear.",
    },
    {
      type: "heading",
      id: "ask-about-an-ordinary-day",
      text: "Ask about an ordinary day",
    },
    {
      type: "list",
      title: "Questions for students and staff",
      items: [
        "What does a typical week look like outside class? Where do students usually work together between sessions?",
        "What has been the biggest difference between school and studying here?",
        "What surprised you most in your first term?",
      ],
    },
    {
      type: "heading",
      id: "ask-about-the-work",
      text: "Ask about the work",
    },
    {
      type: "list",
      title: "Questions about learning and support",
      items: [
        "How is the week balanced between lectures, labs or studios, and independent reading?",
        "What kinds of assignments do students find most rewarding here?",
        "What help is available if a course feels difficult?",
      ],
    },
    {
      type: "callout",
      title: "Let the quiet places do some of the talking",
      text: "Try to see an ordinary classroom, corridor or reading table, not only the polished tour stops. Ask whether you can sit in on a session or come back on a normal day. The pace of a place matters as much as its facilities.",
    },
    {
      type: "heading",
      id: "write-it-down",
      text: "Write the answers down",
    },
    {
      type: "paragraph",
      text: "At the end of the visit, give yourself ten minutes to note what you heard. Which answers made you curious? Which made you uneasy? A decision about your next chapter is easier to make when it rests on details from a real day, not only on first impressions from a tour.",
    },
    {
      type: "links",
      title: "Real CIT pages for planning a visit",
      items: [
        {
          label: "Explore Study Programs",
          href: "https://calvin.ac.id/undergraduate-program/",
          note: "All programmes, with their concentrations.",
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
  ],
  editorialNote:
    "This field guide is an illustrative editorial sample for the Explore Calvin design mockup. It is not official admissions advice or an institutional claim. The linked pages are real destinations on calvin.ac.id and cit.to.",
  references: [
    {
      title: "Explore Study Programs",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/undergraduate-program/",
      note: "Official programme list.",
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
      note: "Answers to admissions questions.",
    },
  ],
};

export const scientistsStory: Story = {
  slug: "what-scientists-do-all-day",
  initiative: "next-chapter",
  format: "Explainer",
  topic: "Guidance",
  title: "What do scientists actually do all day?",
  subtitle:
    "Not every hour is a discovery. A closer look at the ordinary texture of lab work—reading, preparing, measuring and noticing—and how to explore that kind of problem before choosing a path.",
  excerpt:
    "For anyone who pictures science as a series of breakthroughs: the field is also made of careful repetition, notebooks and small surprises. An illustrative guide to the work behind the headline.",
  author: "Dewi Anggraini",
  publishedAt: "2026-11-24",
  readingMinutes: 5,
  visual: {
    kind: "photo",
    src: "/photos/research-lab.jpg",
    alt: "Students in white lab coats talking at a bench while one of them adjusts a microscope in a laboratory.",
  },
  body: [
    {
      type: "paragraph",
      text: "Mention a career in science and many people picture a single moment: the flash of insight, the chart that finally works, the discovery that makes the news. The picture is not false. It is only a very short highlight of a much longer process.",
    },
    {
      type: "paragraph",
      text: "If you are trying to decide whether science fits you, the highlight reel is a poor guide. It is more useful to ask what the ordinary work looks like, because that is what most days will contain.",
    },
    {
      type: "heading",
      id: "most-days-look-like-a-craft",
      text: "Most days look like a craft",
    },
    {
      type: "paragraph",
      text: "Scientific work includes a great deal of reading, preparing, checking and repeating. A researcher reads what others have found, sets up equipment, makes a measurement, writes it down and tries again to see whether the result holds. There is cleaning up, labelling and waiting. None of it is an interruption of the real work. It is the work.",
    },
    {
      type: "heading",
      id: "skills-that-show-up-early",
      text: "The skills that show up early",
    },
    {
      type: "list",
      title: "Habits that matter in many fields, not only science",
      items: [
        "Keeping a clear record so that you, or someone else, can repeat a step.",
        "Noticing when a result looks strange instead of waving it away.",
        "Asking for help and checking your own reasoning out loud.",
        "Staying patient with repetition while keeping the bigger question in view.",
      ],
    },
    {
      type: "callout",
      title: "A better question than “am I smart enough?”",
      text: "Try instead: do I like the kind of problem this work keeps asking? Do I enjoy getting to the bottom of how something works, even when the answer takes several attempts? Those questions are more useful than a label.",
    },
    {
      type: "heading",
      id: "how-to-explore-it-now",
      text: "How to explore it now",
    },
    {
      type: "paragraph",
      text: "You do not need a laboratory to begin. Read the descriptions of the programmes that interest you and notice which course titles you are drawn to. Ask people what their ordinary workday includes, not only what they achieved. If you can, visit a lab or a research talk and watch how questions are asked. The aim is not to lock in a career. It is to find out what kind of problem you like to stay with.",
    },
    {
      type: "links",
      title: "Real CIT pages for exploring science and research",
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
          label: "Calvin Research Center",
          href: "https://crc.calvin.ac.id/",
          note: "Research and inquiry at Calvin Institute of Technology.",
          external: true,
        },
      ],
    },
  ],
  editorialNote:
    "This explainer is an illustrative editorial sample for the Explore Calvin design mockup. It is not a description of CIT laboratories, programmes or research outcomes. The linked pages are real destinations on calvin.ac.id and crc.calvin.ac.id.",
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
      title: "Calvin Research Center",
      source: "Calvin Institute of Technology",
      url: "https://crc.calvin.ac.id/",
      note: "Official research centre page.",
    },
  ],
};

export const challengeTwoStory: Story = {
  slug: "challenge-two-agreeing-sources",
  initiative: "challenge-accepted",
  format: "Challenge",
  topic: "Thinking",
  title: "Challenge 02: When two sources agree",
  subtitle:
    "A message arrives with two screenshots that say the same thing. Agreement feels like answer enough. A prompt about checking whether two voices are really two.",
  excerpt:
    "Two headlines, same sentence, different banners. Before you share it, here are three first moves to try, and what each one opens.",
  author: "Bima Prasetyo",
  publishedAt: "2026-12-06",
  readingMinutes: 3,
  visual: {
    kind: "type",
    display: "02",
    kicker: "Challenge Accepted!",
    tone: "navy",
  },
  body: [
    {
      type: "paragraph",
      text: "Every Challenge Accepted! prompt begins with a familiar moment. This one is about the feeling of certainty that arrives when a second source repeats the first. Two voices can be persuasive. They can also be one voice wearing two coats.",
    },
    { type: "heading", id: "the-setup", text: "The setup" },
    {
      type: "paragraph",
      text: "You are in a group chat. A screenshot says a new rule starts next month. A second screenshot, from another account, repeats the same sentence. Someone writes: “Two sources. Must be true.” You have five minutes and a search bar. What do you do first?",
    },
    { type: "heading", id: "three-first-moves", text: "Three first moves" },
    {
      type: "list",
      ordered: true,
      title: "Each move is a fair way in. Try one, then try another.",
      items: [
        "Check whether the sources are independent. Two screenshots of the same post, or two accounts quoting one press release, count as one source. Ask where the sentence first appeared.",
        "Read past the headline. Open the original page or document. Who published it, on what date, and does the wording match the screenshot?",
        "Ask what would change your mind. Write down one piece of evidence that would shake the claim, then go looking for it. If nothing could count, the question is about belief rather than evidence.",
      ],
    },
    {
      type: "heading",
      id: "why-this-kind-of-challenge",
      text: "Why this kind of challenge",
    },
    {
      type: "paragraph",
      text: "The aim is not to win the group chat. It is to practise noticing how a claim was put together, and to slow down at the exact moment agreement feels most comfortable. There is no trick answer at the bottom of the page.",
    },
    {
      type: "list",
      ordered: true,
      title: "How to run this challenge with someone else",
      items: [
        "Choose your first move separately, without saying which one you picked.",
        "Compare what each move made visible. Notice where your reasoning overlaps and where it differs.",
        "Find one message from your own week and try a different move on it.",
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
      ],
    },
  ],
  editorialNote:
    "This is an illustrative challenge created for the Explore Calvin design mockup. The prompt is original sample content. It does not collect responses, and it is not an official CIT activity. The linked pages are real destinations on calvin.ac.id.",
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

export const challengeThreeStory: Story = {
  slug: "challenge-three-chart-that-looks-certain",
  initiative: "challenge-accepted",
  format: "Challenge",
  topic: "Thinking",
  title: "Challenge 03: The chart that looks certain",
  subtitle:
    "A line climbs steeply from the corner of a slide. Before you repeat the number, slow down and look at the frame around it.",
  excerpt:
    "A chart can be accurate and still tell half a story. A short prompt on reading the axes, the labels and everything the picture leaves outside the frame.",
  author: "Bima Prasetyo",
  publishedAt: "2026-11-30",
  readingMinutes: 3,
  visual: {
    kind: "type",
    display: "Chart?",
    kicker: "Challenge Accepted!",
    tone: "ink",
  },
  body: [
    {
      type: "paragraph",
      text: "Charts are arguments with a tidy surface. A line goes up, a bar stands taller, a number sits beside an arrow, and the eye reaches a conclusion before the mind has asked a question. This challenge asks you to slow down at the frame.",
    },
    { type: "heading", id: "the-setup", text: "The setup" },
    {
      type: "paragraph",
      text: "A slide shows a line rising sharply from the bottom left to the top right. The label reads “Interest is growing.” There are no numbers on the vertical axis. You have one minute before the next slide. What do you ask first?",
    },
    { type: "heading", id: "three-first-moves", text: "Three first moves" },
    {
      type: "list",
      ordered: true,
      title: "Pick one question to ask before you decide",
      items: [
        "Find the axes. What is being measured, from where to where, and does the vertical axis start at zero? A chart can look dramatic because of where the frame begins.",
        "Ask: compared with what? A single line has no context. Is this a change over time, a gap between groups, or a sketch standing in for a measurement?",
        "Name what is missing. Who or what is left out? What unit is used? “Can we see the table behind this chart?” is a fair and useful question.",
      ],
    },
    {
      type: "callout",
      title: "The point is not suspicion",
      text: "A good chart survives a hard look. The challenge is to check the frame before deciding whether the picture has earned your trust.",
    },
    {
      type: "paragraph",
      text: "Charts are useful because they compress. That is also why they can mislead without saying anything false. The habit worth building is simple: before you repeat a number, look at what the picture chose to show, and what it left outside the frame.",
    },
    {
      type: "list",
      ordered: true,
      title: "Try it on a chart from your week",
      items: [
        "Find one chart in a news story or a slide from class.",
        "Ask one of the three questions about it, then ask a second.",
        "Write down what changed in how you read the picture.",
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
          label: "Gallery",
          href: "https://calvin.ac.id/gallery/",
          note: "Photographs from events and gatherings on campus.",
          external: true,
        },
      ],
    },
  ],
  editorialNote:
    "This is an illustrative challenge created for the Explore Calvin design mockup. The prompt is original sample content. It does not collect responses, and it is not an official CIT activity. The linked pages are real destinations on calvin.ac.id.",
  references: [
    {
      title: "News",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/news-events-2-3/",
      note: "Official news page.",
    },
    {
      title: "Gallery",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/gallery/",
      note: "Official campus gallery.",
    },
  ],
};

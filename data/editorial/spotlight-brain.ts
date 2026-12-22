import type { Story } from "./types";

/* Illustrative stories written for the Explore Spotlight feature
   "The Curious Human Brain". Every article, author and student project here
   is sample editorial content for the Explore Calvin design mockup. None of
   it reports real CIT research, student outcomes or institutional claims.
   The linked sources are real published pages. */

export const brainSleepStory: Story = {
  slug: "why-brain-needs-sleep",
  initiative: "wonder-space",
  format: "Explainer",
  topic: "Health",
  title: "Why does the brain need sleep?",
  subtitle:
    "Sleep looks like the brain switching off. Underneath, it is a busy shift: sorting memories, clearing waste and resetting attention for the day ahead.",
  excerpt:
    "A third of life disappears into sleep. The brain uses that time for work it does not do while you are awake, and the evidence is more interesting than the old idea of simple rest.",
  author: "Nadia Prameswari",
  publishedAt: "2026-12-18",
  readingMinutes: 5,
  visual: {
    kind: "type",
    display: "Sleep",
    kicker: "Night shift",
    tone: "ink",
  },
  body: [
    {
      type: "paragraph",
      text: "Sleep is the most ordinary thing the brain does and one of the least understood. For a long time it looked like a pause: the body lies still, the eyes close and the mind, supposedly, takes a break. Modern sleep research describes something closer to a night shift. The brain stays active, but it works on a different set of tasks.",
    },
    {
      type: "paragraph",
      text: "That shift helps explain why a sleepless night can leave you foggy in a way that a quiet afternoon does not fix. Sleep is not free time for the brain. It is part of how the brain does its job.",
    },
    { type: "heading", id: "a-night-is-a-sequence", text: "A night is a sequence, not a switch" },
    {
      type: "paragraph",
      text: "Sleep is built from cycles. About every ninety minutes, rapid eye movement (REM) sleep alternates with non-REM sleep. Early in the night, non-REM sleep dominates, including the slow-wave stages that are deepest and hardest to wake from. Toward morning, REM sleep takes up larger parts of each cycle. Dreams are most vivid in REM sleep, especially near the end of the night.",
    },
    {
      type: "paragraph",
      text: "The two kinds of sleep are not rivals. They seem to do different jobs. Harvard Health describes non-REM sleep as helping to strengthen declarative memories, the facts, dates and names you can state out loud, while REM sleep reinforces procedural memories, the skills you show by doing, such as playing an instrument or riding a bicycle.",
    },
    { type: "heading", id: "the-night-shift", text: "What the night shift actually does" },
    {
      type: "paragraph",
      text: "The clearest job is memory. During the day, new experiences leave traces that are fragile. During sleep, the brain appears to replay and reorganise some of them, moving information from the hippocampus, a temporary staging area, toward longer-term storage in the cortex. The sleeping brain seems to work hardest on the most difficult learning tasks, which is one reason a good night after a hard lesson matters.",
    },
    {
      type: "paragraph",
      text: "A second job is clearing. Animal studies describe a waste-clearance system in the brain that is more active during sleep than during wakefulness. Researchers led by Maiken Nedergaard at the University of Rochester have studied this system, often called the glymphatic system, and how sleep may help the brain remove waste products built up during the day. Work in people is still developing, so it is best to treat the details as an active area of research rather than a settled rule.",
    },
    {
      type: "paragraph",
      text: "A third job is resetting attention, mood and judgement. One poor night can make it harder to concentrate and easier to react sharply. Over time, regularly short sleep is linked with a higher risk of several health problems, including heart disease, stroke, obesity and dementia, according to the National Institutes of Health. A link is not a simple cause, but the pattern is consistent enough to take seriously.",
    },
    {
      type: "list",
      title: "Habits that support the night shift",
      items: [
        "Keep a regular wake time, including at weekends. A steady rhythm helps the body clock settle.",
        "Dim the lights and step away from bright screens in the hour before bed.",
        "Leave caffeine for earlier in the day and keep the bedroom cool, dark and quiet.",
        "Treat sleep as part of learning, not as time stolen from studying.",
      ],
    },
    {
      type: "callout",
      title: "The useful question",
      text: "Most adults are guided to sleep at least seven hours a night on a regular basis. If you are getting that time and still feel tired most days, that is worth raising with a clinician rather than pushing through. Sleep is not a virtue test, and persistent tiredness can have many causes.",
    },
    {
      type: "paragraph",
      text: "The old picture of sleep as a power button was wrong in a useful way. The brain does not need sleep because it is lazy or because it has run out of work. It needs sleep to finish work it started while you were awake: to sort what is worth keeping, to clear what is not and to hand you back a fresher mind in the morning.",
    },
  ],
  editorialNote:
    "This explainer is an illustrative editorial sample for the Explore Calvin design mockup. It describes general published sleep science and is not medical advice. If you have ongoing trouble sleeping or feel persistently tired, speak with a qualified clinician.",
  references: [
    {
      title: "Good Sleep for Good Health",
      source: "NIH News in Health",
      url: "https://newsinhealth.nih.gov/2021/04/good-sleep-good-health",
      note: "Explains why the brain stays active during sleep, how sleep supports learning and memory, and why regular quality sleep matters for health.",
    },
    {
      title: "How does sleep support memory and learning?",
      source: "Harvard Health",
      url: "https://www.health.harvard.edu/sleep/how-does-sleep-support-memory-and-learning",
      note: "Describes about-90-minute sleep cycles and the different roles of NREM and REM sleep in declarative and procedural memory.",
    },
    {
      title: "Sleep and Memory: How Sleep Helps You Learn and Remember",
      source: "Sleep Foundation",
      url: "https://www.sleepfoundation.org/how-sleep-works/memory-and-sleep",
      note: "Overview of how sleep supports memory consolidation and learning.",
    },
  ],
};

export const brainMemoryStory: Story = {
  slug: "how-memories-form",
  initiative: "wonder-space",
  format: "Explainer",
  topic: "Science",
  title: "How do memories actually form?",
  subtitle:
    "A memory is not a recording placed on a shelf. It is a pattern of connections rebuilt each time you return to it, which is why memory is both sturdy and easy to nudge.",
  excerpt:
    "New experiences pass through stages: encoding, consolidation and retrieval. The biology explains why some moments become vivid, why sleep matters and why two people remember the same event differently.",
  author: "Sari Wulandari",
  publishedAt: "2026-12-17",
  readingMinutes: 6,
  visual: {
    kind: "type",
    display: "Memory",
    kicker: "Making a trace",
    tone: "maroon",
  },
  body: [
    {
      type: "paragraph",
      text: "A memory can feel like a small object you carry around: a photograph, a voice note, a file in a drawer. The feeling is convenient, and it is misleading. What the brain stores is closer to a set of instructions for rebuilding an experience than a fixed copy of it.",
    },
    {
      type: "paragraph",
      text: "That is not a flaw in the design. A system that rebuilt the past exactly would fill up with detail it never needs. A system that keeps the useful pattern and updates it with new experience is more flexible. The trade-off is that memory can change without warning, and even a confident recollection can be wrong.",
    },
    { type: "heading", id: "three-stages", text: "Three stages of a memory" },
    {
      type: "paragraph",
      text: "The first stage is encoding. Attention decides what gets in. Information arrives through the senses, gets brief meaning in working memory, and then either fades or moves on. Without attention, there is little to keep: this is why reading the same page three times while thinking about something else leaves almost nothing behind.",
    },
    {
      type: "paragraph",
      text: "The second stage is consolidation. New memories are initially unstable. Over hours and days, the brain strengthens some connections and lets others weaken. At the level of individual neurons, repeated activity can make the connections between them, called synapses, respond more strongly to each other. This long-lasting strengthening is one of the best-studied pieces of the memory puzzle.",
    },
    {
      type: "paragraph",
      text: "A structure deep in the brain called the hippocampus plays a central role in forming new declarative memories, the kind you can consciously describe. A well-known case made this clear. A man known by his initials, H.M., had part of his hippocampus removed to treat severe epilepsy. Afterward he could still remember much of his earlier life and could learn new physical skills, but he could not form new lasting declarative memories. The case showed that memory is not one ability but several, supported by different systems.",
    },
    {
      type: "paragraph",
      text: "The third stage is retrieval. Using a memory can make it stronger, which is why testing yourself works better than re-reading. Yet retrieval also brings the memory back into a flexible state before it settles again. Each time you recall an event, you rebuild it from traces and present context, and the rebuilt version may shift a little.",
    },
    { type: "heading", id: "sleep-and-memory", text: "What sleep has to do with it" },
    {
      type: "paragraph",
      text: "Sleep is one of the strongest windows for consolidation. During sleep, the brain replays patterns of activity from the day and appears to move information from the hippocampus toward longer-term storage in the cortex. Harvard Health describes sleep as shuttling information from temporary storage into more permanent memory stores, and merging new knowledge with what was already there. That may be why a problem can feel easier after a night's sleep.",
    },
    { type: "heading", id: "memory-is-a-reconstruction", text: "Why memory is a reconstruction" },
    {
      type: "paragraph",
      text: "Because remembering is an active process, memory is open to influence. Research led by the psychologist Elizabeth Loftus showed that the wording of a question can change what witnesses later report, and that people can come to remember details of events that did not happen to them. The participants were not lying. Their memories had been rebuilt with new information woven in.",
    },
    {
      type: "paragraph",
      text: "This does not mean memory is useless. Most of the time it is reliable enough to get us through the day. It does mean that confidence is a poor test of accuracy: a vivid memory can be wrong, and a plain one can be right. Two people who disagree about an event may both be reporting what their brains rebuilt.",
    },
    {
      type: "facts",
      title: "Three conditions that help a memory form",
      note: "Illustrative graphic: Explore Calvin editorial. A summary of points described in the sources listed at the end of this article.",
      items: [
        { label: "Step one", value: "Pay attention" },
        { label: "Step two", value: "Recall it later" },
        { label: "Step three", value: "Protect sleep" },
      ],
    },
    {
      type: "callout",
      title: "A more useful way to picture a memory",
      text: "Think of a path worn into a garden rather than a stone statue. Walking the path makes it clearer. New planting can change its shape. Memories are living traces, not fixed objects.",
    },
    {
      type: "paragraph",
      text: "Understanding memory as a rebuild changes the advice that follows. If you want to remember something, do not simply meet it again. Try to bring it back without looking, spread the practice over days, get enough sleep and keep an eye on what you may be adding each time you retell the story.",
    },
  ],
  editorialNote:
    "This explainer is an illustrative editorial sample for the Explore Calvin design mockup. It summarises general published memory science and is not medical advice.",
  references: [
    {
      title: "Memory",
      source: "Harvard Health",
      url: "https://www.health.harvard.edu/topics/memory",
      note: "Collection of Harvard Health articles on how memory works, what affects it and how to support it.",
    },
    {
      title: "Sleep stages and memory",
      source: "Harvard Health",
      url: "https://www.health.harvard.edu/healthbeat/sleep-stages-and-memory",
      note: "Describes sleep stages and how sleep helps move information from the hippocampus toward longer-term storage.",
    },
    {
      title: "Memory Problems, Forgetfulness, and Aging",
      source: "National Institute on Aging",
      url: "https://www.nia.nih.gov/health/memory-forgetfulness-and-aging-whats-normal-and-whats-not",
      note: "Explains memory and thinking changes, including which changes are common with age and which are worth discussing with a clinician.",
    },
  ],
};

export const uLearnStory: Story = {
  slug: "curiosity-to-experiment-how-we-learn",
  initiative: "u-project",
  format: "Project story",
  topic: "Science",
  title: "From curiosity to experiment: exploring how we learn",
  subtitle:
    "A fictional student team turns a common study habit into a two-week self-experiment: re-reading notes versus testing themselves from memory.",
  excerpt:
    "An illustrative project story for The U Project: how a mock group of CIT students designs a small, honest experiment about study habits, keeps the results modest and shares what they would do differently.",
  author: "Bima Prasetyo",
  publishedAt: "2026-12-18",
  readingMinutes: 5,
  visual: {
    kind: "type",
    display: "Recall",
    kicker: "Learning lab",
    tone: "navy",
  },
  body: [
    {
      type: "paragraph",
      text: "This is an illustrative project story for The U Project. The team, the experiment and the results below are fictional, written to show how a small learning project can be told. No CIT student group ran this study, and the numbers describe a made-up exercise, not institutional data.",
    },
    {
      type: "paragraph",
      text: "In the fictional brief, four students share a table in the library and a complaint. They have been re-reading their notes for weeks and still blank on the test. One of them asks a question that turns into a project: is re-reading actually the best use of study time, or does it only feel productive?",
    },
    { type: "heading", id: "the-question", text: "A question worth a small test" },
    {
      type: "paragraph",
      text: "The team decides not to read a pile of books first. They want to see something for themselves. Their plan is deliberately modest: two short readings from their own course material, two study methods and one short quiz three days later. The whole experiment fits into two weeks and a shared notebook.",
    },
    {
      type: "list",
      ordered: true,
      title: "How the fictional experiment ran",
      items: [
        "Set the conditions. Everyone read the same two passages. For one passage they re-read it twice. For the other they read it once, closed the notes and wrote down everything they could recall.",
        "Keep the time fair. Each study session was capped at the same length, so one method did not simply get more minutes.",
        "Test after a delay. Three days later, each student took the same short quiz on both passages without looking at their notes.",
        "Record the messy parts. The notebook kept the first attempt, including the passage that felt too hard and the quiz question that turned out to be ambiguous.",
      ],
    },
    {
      type: "callout",
      title: "The rule the team set for itself",
      text: "Test it on yourselves before you ask anyone else to try it. If the method is too slow, too dull or too easy to fake, the team wants to know that before writing a single recommendation.",
    },
    { type: "heading", id: "what-happened", text: "What the fictional team found" },
    {
      type: "paragraph",
      text: "On the delayed quiz, all four students scored higher on the passage they had recalled from memory than on the passage they had re-read. The gap was small and uneven. One student did about the same on both. Another forgot almost everything from the first passage until a friend reminded her of the heading, and then a surprising amount came back at once.",
    },
    {
      type: "paragraph",
      text: "The team is careful about what this proves. Four students, two passages and one quiz are not a study. What they have is a reason to look up what larger groups of researchers have found. Published work, including the National Academies report How People Learn II, describes retrieval practice and spaced practice as strong ways to strengthen learning, and warns that fluent re-reading can create a false sense of mastery.",
    },
    { type: "heading", id: "what-they-would-change", text: "What the team would do differently" },
    {
      type: "paragraph",
      text: "Their own review is blunt. They would recruit more people, test after a full week as well as three days, and use a quiz written by someone who had not seen the passages. They also noticed that writing down what they remembered felt much harder than re-reading and took more concentration. That difficulty, they suspected, was the point.",
    },
    {
      type: "links",
      title: "Real CIT pages connected to learning",
      items: [
        {
          label: "Reformed Liberal Arts Curriculum",
          href: "https://calvin.ac.id/rlac-cit/",
          note: "Real CIT page: the curriculum across every programme.",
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
      text: "A project does not need a laboratory to be an experiment. It needs a question the team actually cares about, a method small enough to finish, a willingness to report what happened and one more thing worth trying. The next version of this project could take one student's quiz mistake and turn it into a better question.",
    },
  ],
  editorialNote:
    "This is an illustrative project story created for the Explore Calvin design mockup. The team, its experiment and its results are fictional and written as an example of editorial storytelling for The U Project. It is not a record of a real Calvin Institute of Technology student project, programme or activity. The linked pages are real destinations on calvin.ac.id.",
  references: [
    {
      title: "How People Learn II: Learners, Contexts, and Cultures",
      source: "National Academies of Sciences, Engineering, and Medicine",
      url: "https://nap.nationalacademies.org/catalog/24783/how-people-learn-ii-learners-contexts-and-cultures",
      note: "Report on learning research, including the value of retrieval practice, spaced practice and active engagement.",
    },
    {
      title: "The Learning Scientists",
      source: "The Learning Scientists",
      url: "https://www.learningscientists.org/",
      note: "Resources that explain retrieval practice, spaced practice and other evidence-based study strategies.",
    },
  ],
};

export const neuroscienceStory: Story = {
  slug: "neuroscience-next-academic-interest",
  initiative: "next-chapter",
  format: "Field guide",
  topic: "Guidance",
  title: "Could neuroscience be your next academic interest?",
  subtitle:
    "Neuroscience sits where biology, psychology, chemistry and computing meet. A guide to what the field studies, what learning it feels like and how to test the interest before you commit.",
  excerpt:
    "If you are curious about the brain, you do not need a laboratory to begin. A practical field guide to the questions, habits and subjects that make neuroscience a good fit, and where to check programme details at CIT.",
  author: "Dewi Anggraini",
  publishedAt: "2026-12-17",
  readingMinutes: 5,
  visual: {
    kind: "type",
    display: "Next?",
    kicker: "A field of questions",
    tone: "paper2",
  },
  body: [
    {
      type: "paragraph",
      text: "Neuroscience is the study of how the nervous system works: how neurons talk to each other, how circuits produce sensation and movement, and how the brain supports memory, emotion, language and choice. It asks questions you can state simply and spend a career unpacking. How does a moment become a memory? Why does a song pull a feeling out of nowhere? What changes in the brain when a person learns to read?",
    },
    {
      type: "paragraph",
      text: "If those questions sound like your kind of problem, neuroscience may be worth exploring. It is not the only path into them. Psychology, biology, medicine, engineering, computer science and philosophy all meet the brain from different sides.",
    },
    { type: "heading", id: "what-the-field-studies", text: "One field, many doors" },
    {
      type: "paragraph",
      text: "Neuroscience is less a single subject than a family of them. Some researchers study molecules and cells, looking at how a synapse changes. Some record activity across whole circuits or image living brains. Some study behaviour and cognition, often working with psychology. Some build models and use computation to test what a theory would predict. Clinical work brings the same questions to people with injury, illness or changing function.",
    },
    {
      type: "paragraph",
      text: "What holds the family together is a habit of moving between levels. A good neuroscience question often asks how a change at one level, say a receptor or a sleep stage, shows up at another, say attention or memory. If you enjoy holding more than one explanation in mind at once, the field may suit you.",
    },
    { type: "heading", id: "what-learning-it-looks-like", text: "What learning it is actually like" },
    {
      type: "paragraph",
      text: "Expect a lot of biology and chemistry, some mathematics and statistics, and a growing amount of computing. You will read primary research papers that are slow to decode at first. You will also spend time on the unglamorous craft that makes good science possible: keeping clear records, checking a protocol, repeating a measurement and noticing when a result looks strange.",
    },
    {
      type: "list",
      title: "Ways to test the interest this term",
      items: [
        "Follow one question for a month. Keep a short note of what you read and what surprised you.",
        "Look at a few programme pages and read the course lists, not only the titles of the degrees. Notice which courses you are drawn to.",
        "Try a small data task: plot a simple dataset, or read a plain-language summary of a study beside the paper itself.",
        "Ask someone who works near the field what an ordinary week contains. Compare that picture with the one you had.",
      ],
    },
    {
      type: "callout",
      title: "You do not need a perfect plan",
      text: "A single school subject does not lock you out, and a late interest is not a disadvantage. What helps is steady curiosity, a willingness to be a beginner and the habit of checking your own reasoning. Those are easier to build than a perfect CV.",
    },
    { type: "heading", id: "where-to-look-at-cit", text: "Where to look at Calvin Institute of Technology" },
    {
      type: "paragraph",
      text: "If you want to explore at CIT, start with the official programme list on calvin.ac.id and read the concentrations carefully. Look for programmes that include biology, psychology, chemistry, mathematics or computing, and check the curriculum pages for the courses you would take. The links below are the real pages to use. They describe CIT's published programmes and curriculum; they are not a promise of a specific major, and this guide is illustrative sample content.",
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
          label: "Calvin Research Center",
          href: "https://crc.calvin.ac.id/",
          note: "Research and inquiry at Calvin Institute of Technology.",
          external: true,
        },
      ],
    },
    {
      type: "paragraph",
      text: "An interest in the brain can lead to many next chapters: further study in science or psychology, work in health or education, or a project close to home that starts with one curious question. You do not have to know the destination yet. Start by noticing which questions you want to keep asking, then take one small step toward them.",
    },
  ],
  editorialNote:
    "This field guide is an illustrative editorial sample for the Explore Calvin design mockup. It is not official admissions advice or a description of CIT programmes, research or outcomes. The linked pages are real destinations on calvin.ac.id and crc.calvin.ac.id.",
  references: [
    {
      title: "Explore Study Programs",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/undergraduate-program/",
      note: "Official programme list with concentrations.",
    },
    {
      title: "Reformed Liberal Arts Curriculum",
      source: "Calvin Institute of Technology",
      url: "https://calvin.ac.id/rlac-cit/",
      note: "Curriculum overview across programmes.",
    },
    {
      title: "Society for Neuroscience — Careers",
      source: "Society for Neuroscience",
      url: "https://www.sfn.org/careers",
      note: "Information about careers and training paths connected to neuroscience.",
    },
  ],
};

export const brainTeaserStory: Story = {
  slug: "brain-teaser-bat-and-ball",
  initiative: "challenge-accepted",
  format: "Challenge",
  topic: "Thinking",
  title: "Can You Solve This Brain Teaser?",
  subtitle:
    "A bat and a ball cost $1.10. The bat costs $1 more than the ball. The first answer that arrives is usually wrong. Here is how to slow down and check it.",
  excerpt:
    "The bat-and-ball question has tripped up readers since it was published in 2005. A short challenge about fast answers, patient checking and the value of a second look.",
  author: "Bima Prasetyo",
  publishedAt: "2026-12-16",
  readingMinutes: 3,
  visual: {
    kind: "type",
    display: "Quick?",
    kicker: "Challenge Accepted!",
    tone: "gold",
  },
  body: [
    {
      type: "paragraph",
      text: "Every Challenge Accepted! prompt begins with a familiar moment. This one is the feeling of an answer arriving before you have finished reading the question. That feeling is useful most of the time. Here it is worth a second look.",
    },
    { type: "heading", id: "the-setup", text: "The setup" },
    {
      type: "paragraph",
      text: "A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost?",
    },
    {
      type: "paragraph",
      text: "Read it again. What was the first number that came to mind? For many people it is ten cents. The number arrives quickly, fits the rhythm of the sentence and feels finished. Hold it for a moment before you decide.",
    },
    { type: "heading", id: "three-first-moves", text: "Three first moves" },
    {
      type: "list",
      ordered: true,
      title: "Each move is a fair way in. Try one before you read further.",
      items: [
        "Write it down. Let the ball cost x. Then the bat costs x + 1. The total is 2x + 1 = 1.10, so 2x = 0.10 and x = 0.05. The ball costs five cents.",
        "Check the answer you first liked. If the ball cost ten cents, the bat would cost $1.10 and the total would be $1.20. That is ten cents too much. The quick answer cannot be right.",
        "Notice the pull. Why did ten cents feel so convincing? It is the difference between the two prices, not the price of the ball. The mind grabs the easy number and moves on before the next question is asked.",
      ],
    },
    {
      type: "callout",
      title: "The answer",
      text: "The ball costs 5 cents and the bat costs $1.05. Together they cost $1.10, and the bat is $1.00 more than the ball. If you first thought ten cents, you are in good company. The question became famous because so many readers, including students at several universities, answered it without checking.",
    },
    { type: "heading", id: "why-this-challenge", text: "Why this kind of challenge" },
    {
      type: "paragraph",
      text: "The bat-and-ball question was developed by the behavioural scientist Shane Frederick and published in 2005 as part of a short test of cognitive reflection. Its point is not to measure intelligence. It is to catch the moment when a fast, intuitive answer slips past the slower work of checking.",
    },
    {
      type: "paragraph",
      text: "That moment happens far beyond brain teasers. It shows up in a headline you are about to share, a graph you are about to quote, a first impression you are about to trust. A quick answer is often right. The habit worth building is knowing when to ask for a second one.",
    },
    {
      type: "list",
      ordered: true,
      title: "Try it on someone else",
      items: [
        "Read the question aloud once, slowly, and let the other person answer before you explain.",
        "Ask how they checked, not only what they said. Compare their first answer with the calculation.",
        "Keep one thing from the exchange: a question you want to double-check in your own week.",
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
    "This is an illustrative challenge created for the Explore Calvin design mockup. The bat-and-ball question is the well-known Cognitive Reflection Test item published by Shane Frederick in 2005; the framing and reflection prompts here are original sample content. It does not collect responses, and it is not an official CIT activity. The linked pages are real destinations on calvin.ac.id.",
  references: [
    {
      title: "Cognitive Reflection and Decision Making",
      source: "Journal of Economic Perspectives, American Economic Association",
      url: "https://www.aeaweb.org/articles?id=10.1257/089533005775196732",
      note: "Shane Frederick's 2005 article introducing the bat-and-ball question and the Cognitive Reflection Test.",
    },
  ],
};

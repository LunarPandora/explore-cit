/* Content for the Explore Calvin homepage.

   Every link, label, quote, photograph and descriptor comes from one of two
   places: a page published by Calvin Institute of Technology (calvin.ac.id and
   its subdomains), or the design direction the CIT team gave for this study.
   The four initiative names have no published pages on calvin.ac.id yet, so
   their links go to CIT's own site search. Nothing here is invented. */

export const site = {
  name: "Explore Calvin",
  institution: "Calvin Institute of Technology",
  tagline: "God's People for God's Glory",
  home: "https://calvin.ac.id/",
};

export type Initiative = {
  id: string;
  index: string;
  name: string;
  /* The character line comes from the Explore Calvin design direction. */
  character: string;
  /* No official page exists yet; this opens calvin.ac.id site search. */
  href: string;
  searchLabel: string;
};

export const initiatives: Initiative[] = [
  {
    id: "wonder-space",
    index: "01",
    name: "Wonder Space",
    character: "Intellectual curiosity and editorial discovery.",
    href: "https://calvin.ac.id/?s=wonder+space",
    searchLabel: "Find Wonder Space on calvin.ac.id",
  },
  {
    id: "u-project",
    index: "02",
    name: "The U Project",
    character: "Creativity, projects, and making.",
    href: "https://calvin.ac.id/?s=u+project",
    searchLabel: "Find The U Project on calvin.ac.id",
  },
  {
    id: "next-chapter",
    index: "03",
    name: "Your Next Chapter",
    character: "Possibilities, development, and exploration.",
    href: "https://calvin.ac.id/?s=your+next+chapter",
    searchLabel: "Find Your Next Chapter on calvin.ac.id",
  },
  {
    id: "challenge-accepted",
    index: "04",
    name: "Challenge Accepted!",
    character: "Participation, problem-solving, and challenges.",
    href: "https://calvin.ac.id/?s=challenge+accepted",
    searchLabel: "Find Challenge Accepted! on calvin.ac.id",
  },
];

export type LinkItem = {
  label: string;
  href: string;
  note: string;
};

/* Wonder Space: real pages for readers who follow a question further. */
export const wonderLinks: LinkItem[] = [
  {
    label: "Calvin Research Center",
    href: "https://crc.calvin.ac.id/",
    note: "Research and inquiry at Calvin Institute of Technology.",
  },
  {
    label: "Reformed Liberal Arts Curriculum",
    href: "https://calvin.ac.id/rlac-cit/",
    note: "The curriculum across every programme.",
  },
  {
    label: "Explore Study Programs",
    href: "https://calvin.ac.id/undergraduate-program/",
    note: "All ten programmes, with their concentrations.",
  },
  {
    label: "Why Calvin",
    href: "https://calvin.ac.id/why/",
    note: "Who CIT is and what it holds to.",
  },
];

/* The U Project: real places and pages for making and meeting. */
export const uProjectLinks: LinkItem[] = [
  {
    label: "Student Life",
    href: "https://calvin.ac.id/life-at-calvin/",
    note: "Dormitory, dining hall, chapel and cultural centre on one campus.",
  },
  {
    label: "Facilities and services",
    href: "https://calvin.ac.id/facility-and-services/",
    note: "Pilgrims Gym, the library and other campus facilities.",
  },
  {
    label: "Gallery",
    href: "https://calvin.ac.id/gallery/",
    note: "Photographs from events and gatherings on campus.",
  },
];

/* Your Next Chapter: the steps a prospective student can take today. */
export const chapters: LinkItem[] = [
  {
    label: "Explore Study Programs",
    href: "https://calvin.ac.id/undergraduate-program/",
    note: "All ten programmes, with their concentrations.",
  },
  {
    label: "Schedule a Visit",
    href: "https://cit.to/calvinvisit",
    note: "Book a campus visit.",
  },
  {
    label: "Tuition & Scholarships",
    href: "https://calvin.ac.id/tuition-fee/",
    note: "What a year costs.",
  },
  {
    label: "How to Apply",
    href: "https://calvin.ac.id/how-to-apply/",
    note: "The steps to apply to CIT.",
  },
  {
    label: "Apply Now",
    href: "https://apply.calvin.ac.id/",
    note: "Open the admissions portal.",
  },
];

/* Challenge Accepted!: the public record and the conviction it stands on. */
export const challengeLinks: LinkItem[] = [
  {
    label: "News",
    href: "https://calvin.ac.id/news-events-2-3/",
    note: "What CIT has published.",
  },
  {
    label: "Student Achievements",
    href: "https://calvin.ac.id/?s=student+achievements",
    note: "Open CIT's site search.",
  },
  {
    label: "Events",
    href: "https://calvin.ac.id/news-events-2-2/",
    note: "What is coming up at CIT.",
  },
  {
    label: "Gallery",
    href: "https://calvin.ac.id/gallery/",
    note: "Photographs from campus events.",
  },
];

/* Published on calvin.ac.id, under "We are challenged". */
export const conviction = {
  label: "We are challenged",
  text: "Christ’s supremacy over everything challenges our presumed autonomous thinking.",
  source: "Calvin Institute of Technology",
};

export const closingLinks: LinkItem[] = [
  {
    label: "Explore Study Programs",
    href: "https://calvin.ac.id/undergraduate-program/",
    note: "All ten programmes, with their concentrations.",
  },
  {
    label: "Tuition & Scholarships",
    href: "https://calvin.ac.id/tuition-fee/",
    note: "What a year costs.",
  },
  {
    label: "Admissions FAQ",
    href: "https://calvin.ac.id/faq/",
    note: "Answers to admissions questions.",
  },
  {
    label: "Contact Us",
    href: "https://cit.to/askcalvin",
    note: "Ask Calvin a question.",
  },
];

export const calvinLinks: LinkItem[] = [
  {
    label: "Why Calvin",
    href: "https://calvin.ac.id/why/",
    note: "Who CIT is and what it holds to.",
  },
  {
    label: "Explore Study Programs",
    href: "https://calvin.ac.id/undergraduate-program/",
    note: "All ten programmes.",
  },
  {
    label: "Life at Calvin",
    href: "https://calvin.ac.id/life-at-calvin/",
    note: "Dormitory, dining hall, chapel and cultural centre.",
  },
  {
    label: "How to Apply",
    href: "https://calvin.ac.id/how-to-apply/",
    note: "The steps to apply to CIT.",
  },
  {
    label: "News & Events",
    href: "https://calvin.ac.id/news-events-2-3/",
    note: "What CIT has published.",
  },
  {
    label: "Reformed Liberal Arts Curriculum",
    href: "https://calvin.ac.id/rlac-cit/",
    note: "The curriculum across every programme.",
  },
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/calvinuni/" },
  { label: "YouTube", href: "https://www.youtube.com/c/CalvinInstituteofTechnology" },
  { label: "Facebook", href: "https://www.facebook.com/calvinuniv" },
];

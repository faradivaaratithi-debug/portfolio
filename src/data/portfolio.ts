// All the content of the portfolio lives here. Edit this file to update the site.

export const profile = {
  name: "Faradiva Haque Tithi",
  shortName: "Tithi",
  role: "UI Designer & Frontend Developer",
  tagline: "I design clear, friendly interfaces and build them with React and Next.js.",
  about:
    "CSE student at AIUB (Information Systems). I design in Figma and build responsive, accessible web apps, from layout to live deployment.",
  // The "quick introduction" card at the top of the page.
  facts: [
    { label: "Focus", value: "UI design & frontend" },
    { label: "Study", value: "CSE, AIUB" },
    { label: "Major", value: "Information Systems" },
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Open to", value: "Full-time roles & internships" },
  ],
  // Short status shown at the top of the page.
  availability: "Open to work",
  contactNote: "Open to full-time roles, internships and freelance work.",
  email: "tithifaradivahaque@gmail.com",
  github: "https://github.com/faradivaaratithi-debug",
  githubCoursework: "https://github.com/FaradivaTithi",
  linkedin: "https://www.linkedin.com/in/faradiva-haque-tithi",
  // Put your CV at public/cv.pdf, then set this to "/cv.pdf" to show the CV buttons.
  cv: "/cv.pdf",
  // Profile photo in the public folder.
  photo: "/profile.jpg",
};

export const skillGroups = [
  {
    title: "UI Design",
    skills: ["Figma", "Wireframing", "Prototyping", "Design systems", "Responsive design", "Accessibility", "Canva"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "REST APIs", "PostgreSQL", "SQL", "Prisma", "PHP", "Firebase"],
  },
  {
    title: "Programming",
    skills: ["Python", "Java", "C++", "C#"],
  },
  {
    title: "Machine Learning",
    skills: ["PyTorch", "CNNs", "scikit-learn", "Google Colab"],
  },
  {
    title: "Tools",
    skills: ["Git & GitHub", "Vercel", "Vite", "Microsoft Office"],
  },
];

export const experience = [
  { role: "Campus Ambassador", org: "Suhash" },
  { role: "Lance Corporal (LCpl)", org: "Bangladesh National Cadet Corps (BNCC)" },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  highlights: string[];
  tech: string[];
  live?: string;
  // Button text for the live link (defaults to "Live demo").
  liveLabel?: string;
  source?: string;
  accent: "sky" | "lavender";
};

export const projects: Project[] = [
  {
    title: "DevInk",
    kind: "Full-stack blog platform",
    description: "A blog for developers with Google sign-in, Markdown posts, likes, comments and bookmarks.",
    highlights: ["Role-based access and a validated REST API", "Markdown editor with live preview and drafts"],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    live: "https://devink-orcin.vercel.app",
    source: "https://github.com/faradivaaratithi-debug/DevInk",
    accent: "sky",
  },
  {
    title: "StudyFlow",
    kind: "Study planner",
    description: "A calm planner for courses, coursework and focus sessions.",
    highlights: ["Google sign-in with Firebase", "Private per-user data in Firestore"],
    tech: ["React", "Vite", "Firebase"],
    live: "https://studyflow-so-thy.vercel.app",
    source: "https://github.com/faradivaaratithi-debug/studyflow",
    accent: "lavender",
  },
  {
    title: "Canva Portfolio",
    kind: "Visual design",
    description: "A 10-page visual portfolio designed in Canva.",
    highlights: [],
    tech: ["Canva", "Layout", "Typography"],
    live: "https://www.canva.com/design/DAGZAcpMi5M/cyg609Bh6c-E3jHTRx1v_g/view",
    liveLabel: "View design",
    accent: "sky",
  },
  {
    title: "Mango Leaf Disease Classifier",
    kind: "Computer vision · Coursework",
    description: "A CNN built from scratch to classify mango leaf diseases from photos.",
    highlights: [],
    tech: ["Python", "PyTorch", "scikit-learn"],
    source: "https://github.com/FaradivaTithi/CVPR",
    accent: "lavender",
  },
  {
    title: "PHP MVC Web Application",
    kind: "Web Technologies · Coursework",
    description: "A server-rendered web app built without a framework, using the MVC pattern.",
    highlights: [],
    tech: ["PHP", "MVC", "Apache"],
    source: "https://github.com/FaradivaTithi/Summer_WTech",
    accent: "sky",
  },
  {
    title: "Line Following Robot",
    kind: "University project",
    description: "A multipurpose line-following robot built at AIUB.",
    highlights: [],
    tech: ["Robotics"],
    accent: "lavender",
  },
];

// "Publication & achievements" section.
export const publications = [
  { title: "Barriers to Digital Equity", type: "Publication" },
  { title: "Tech Usage and Digital Behavior", type: "Research project" },
  { title: "2nd prize, story writing competition", type: "Achievement" },
  { title: "Poster presentation", type: "Achievement" },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    detail: "Major in Information Systems",
    school: "American International University-Bangladesh (AIUB)",
    years: "2022 – Present",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    detail: "Science",
    school: "Bangladesh Navy College, Dhaka",
    years: "2021",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    detail: "Science",
    school: "Monipur High School & College",
    years: "2019",
  },
];

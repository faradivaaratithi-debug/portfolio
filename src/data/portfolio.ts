// All the content of the portfolio lives here. Edit this file to update the site.

export const profile = {
  name: "Faradiva Haque Tithi",
  shortName: "Tithi",
  role: "Full-Stack Web Developer",
  tagline:
    "I build clean, full-stack web apps with React and Next.js, and I'm exploring computer vision with PyTorch.",
  about: [
    "I'm a full-stack web developer with a Computer Science & Engineering background from AIUB, and I enjoy turning ideas into products people can actually use. Most of my work is on the web: React and Next.js on the front end, REST APIs and PostgreSQL on the back end, and Google sign-in to tie it together.",
    "I like code that is easy to read, interfaces that feel calm, and shipping things end to end, from the database schema to a live deployment on Vercel. Outside web development, I've trained convolutional neural networks from scratch for image classification.",
  ],
  // The "quick introduction" card at the top of the page.
  facts: [
    { label: "Focus", value: "Full-stack web development" },
    { label: "Study", value: "Computer Science & Engineering, AIUB" },
    { label: "Major", value: "Information Systems" },
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Open to", value: "Full-time roles & internships" },
  ],
  // Short status shown at the top of the page.
  availability: "Open to work",
  contactNote:
    "I'm open to full-time developer roles, internships and freelance projects. If you have a role, a project or a question, I'd love to hear from you.",
  email: "tithifaradivahaque@gmail.com",
  github: "https://github.com/faradivaaratithi-debug",
  githubCoursework: "https://github.com/FaradivaTithi",
  // Paste your LinkedIn profile URL here to show the LinkedIn button.
  linkedin: "https://www.linkedin.com/in/faradiva-haque-tithi",
  // Put your CV at public/cv.pdf, then set this to "/cv.pdf" to show the CV buttons.
  cv: "",
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "REST APIs", "PostgreSQL", "Prisma ORM", "PHP (MVC)", "Firebase"],
  },
  {
    title: "Auth & DevOps",
    skills: ["Google OAuth", "Better Auth", "Git & GitHub", "Vercel", "Vite"],
  },
  {
    title: "Machine Learning",
    skills: ["Python", "PyTorch", "CNNs", "scikit-learn", "Google Colab"],
  },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  highlights: string[];
  tech: string[];
  live?: string;
  source: string;
  accent: "sky" | "lavender";
};

export const projects: Project[] = [
  {
    title: "DevInk",
    kind: "Full-stack blog platform",
    description:
      "A blogging platform for developers. Sign in with Google, write posts in Markdown, and like, comment on and bookmark articles.",
    highlights: [
      "Google sign-in with database sessions and role-based access",
      "REST API with Zod validation and owner/admin permission checks",
      "Markdown editor with live preview, drafts, tags, search and pagination",
    ],
    tech: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Better Auth", "Tailwind CSS"],
    live: "https://devink-orcin.vercel.app",
    source: "https://github.com/faradivaaratithi-debug/DevInk",
    accent: "sky",
  },
  {
    title: "StudyFlow",
    kind: "Study planner",
    description:
      "A calm study planner for courses, coursework, focus sessions and weekly progress, with private cloud data for each student.",
    highlights: [
      "Google sign-in with Firebase Authentication",
      "Per-user data in Cloud Firestore, protected by security rules",
      "Works offline as a demo, using sample data stored in the browser",
    ],
    tech: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "JavaScript"],
    live: "https://studyflow-so-thy.vercel.app",
    source: "https://github.com/faradivaaratithi-debug/studyflow",
    accent: "lavender",
  },
  {
    title: "Mango Leaf Disease Classifier",
    kind: "Computer vision · Coursework",
    description:
      "A convolutional neural network built from scratch in PyTorch to classify mango leaf diseases from photos.",
    highlights: [
      "Baseline model compared with a regularized model using data augmentation",
      "Learning-rate scheduling, training curves and filter visualisations",
      "Evaluation on a held-out test set with a confusion matrix",
    ],
    tech: ["Python", "PyTorch", "torchvision", "scikit-learn", "Google Colab"],
    source: "https://github.com/FaradivaTithi/CVPR",
    accent: "sky",
  },
  {
    title: "PHP MVC Web Application",
    kind: "Web Technologies · Coursework",
    description:
      "A server-rendered web application built without a framework, following the Model–View–Controller pattern.",
    highlights: [
      "Hand-written router, controllers, models and views",
      "Middleware layer for request checks",
      "Clean URLs with Apache .htaccess rewriting",
    ],
    tech: ["PHP", "MVC", "Apache", "HTML & CSS"],
    source: "https://github.com/FaradivaTithi/Summer_WTech",
    accent: "lavender",
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  major: "Major in Information Systems",
  school: "American International University-Bangladesh (AIUB)",
  // Add more courses here.
  coursework: ["Web Technologies", "Computer Vision & Pattern Recognition"],
};

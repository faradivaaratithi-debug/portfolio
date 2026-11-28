// All the content of the portfolio lives here. Edit this file to update the site.

export const profile = {
  name: "Faradiva Haque Tithi",
  shortName: "Tithi",
  role: "UI Designer & Frontend Developer",
  tagline:
    "I design clear, friendly interfaces and build them with React and Next.js, from the first layout to a live, full-stack product.",
  about: [
    "I'm a UI designer and frontend developer with a Computer Science & Engineering background from AIUB. I care about how a product feels: clear layouts, calm colours, readable typography and interactions that make sense without a manual.",
    "Because I can also build the back end (REST APIs, PostgreSQL and Google sign-in), my designs don't stop at a mockup. I take them all the way to a responsive, accessible interface deployed on Vercel. Outside the web, I've trained convolutional neural networks for image classification.",
    "I also bring a writer's eye: I love storytelling and content writing, won 2nd prize in a story writing competition, and spend my free time reading, gardening and taking photos.",
  ],
  // The "quick introduction" card at the top of the page.
  facts: [
    { label: "Focus", value: "UI design & frontend development" },
    { label: "Study", value: "Computer Science & Engineering, AIUB" },
    { label: "Major", value: "Information Systems" },
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Open to", value: "Full-time roles & internships" },
  ],
  // Short status shown at the top of the page.
  availability: "Open to work",
  contactNote:
    "I'm open to full-time UI design, frontend and full-stack roles, as well as internships and freelance projects. If you have a role, a project or a question, I'd love to hear from you.",
  email: "tithifaradivahaque@gmail.com",
  github: "https://github.com/faradivaaratithi-debug",
  githubCoursework: "https://github.com/FaradivaTithi",
  // Paste your LinkedIn profile URL here to show the LinkedIn button.
  linkedin: "https://www.linkedin.com/in/faradiva-haque-tithi",
  // Put your CV at public/cv.pdf, then set this to "/cv.pdf" to show the CV buttons.
  cv: "/cv.pdf",
  // Profile photo in the public folder.
  photo: "/profile.jpg",
};

export const skillGroups = [
  {
    title: "UI Design",
    skills: [
      "Figma",
      "Wireframing & prototyping",
      "Visual hierarchy",
      "Layout & spacing",
      "Typography & colour",
      "Design systems",
      "Responsive design",
      "Accessibility",
      "Canva",
    ],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "REST APIs", "PostgreSQL", "SQL", "Prisma ORM", "PHP (MVC)", "Firebase"],
  },
  {
    title: "Tools",
    skills: ["Git & GitHub", "Vercel", "Vite", "Google OAuth", "Microsoft Office", "PowerPoint"],
  },
  {
    title: "Machine Learning",
    skills: ["Python", "PyTorch", "CNNs", "scikit-learn", "Google Colab"],
  },
  {
    title: "Communication",
    skills: ["Content writing", "Storytelling", "Photography", "Leadership", "Organisation"],
  },
];

// "How I design" section: the principles behind the interfaces.
export const designPrinciples = [
  {
    title: "Clarity first",
    text: "Every screen has one main job. I use size, weight and spacing so the most important action is obvious at a glance.",
    example: "DevInk's editor puts the title and content first, with Write and Preview one click apart.",
  },
  {
    title: "One consistent system",
    text: "A small set of colours, radii and spacing steps, reused everywhere, so the whole product feels like one piece.",
    example: "This portfolio uses just two accent colours, sky blue and lavender, across every component.",
  },
  {
    title: "Calm by design",
    text: "Soft colours, generous white space and clear feedback keep people focused instead of overwhelmed.",
    example: "StudyFlow uses a calm, dark palette made for long study sessions.",
  },
  {
    title: "Works for everyone",
    text: "Layouts adapt from phone to desktop, text keeps strong contrast, and everything works with a keyboard.",
    example: "Real buttons and links, alt text on images, and mobile-first layouts by default.",
  },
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
    description:
      "A blogging platform for developers. Sign in with Google, write posts in Markdown, and like, comment on and bookmark articles.",
    highlights: [
      "Google sign-in with database sessions and role-based access",
      "REST API with Zod validation and owner/admin permission checks",
      "Markdown editor with live preview, drafts, tags, search and pagination",
      "Responsive interface built from a small, consistent set of Tailwind components",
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
      "Calm, dark interface designed for long focus sessions",
    ],
    tech: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "JavaScript"],
    live: "https://studyflow-so-thy.vercel.app",
    source: "https://github.com/faradivaaratithi-debug/studyflow",
    accent: "lavender",
  },
  {
    title: "Canva Portfolio",
    kind: "Visual design · Canva",
    description:
      "A 10-page visual portfolio designed in Canva, introducing me, my education, skills, projects and achievements.",
    highlights: [
      "Photo-led cover with an elegant serif title and a clear role badge",
      "Covers my education, skills, projects, experience and achievements",
    ],
    tech: ["Canva", "Layout", "Typography", "Visual storytelling"],
    live: "https://www.canva.com/design/DAGZAcpMi5M/cyg609Bh6c-E3jHTRx1v_g/view",
    liveLabel: "View design",
    accent: "sky",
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
    accent: "lavender",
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
    accent: "sky",
  },
];

// "Experience & achievements" section.
export const experience = [
  { role: "Campus Ambassador", org: "Suhash", type: "Experience" },
  { role: "Lance Corporal (LCpl)", org: "Bangladesh National Cadet Corps (BNCC)", type: "Leadership" },
  { role: "Line Following Robot for Multipurpose Usage", org: "University project, AIUB", type: "Project" },
  { role: "Barriers to Digital Equity", org: "Publication", type: "Research" },
  { role: "2nd prize, story writing", org: "Writing competition", type: "Achievement" },
  { role: "Poster presentation", org: "Academic presentation", type: "Achievement" },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    detail: "Major in Information Systems",
    school: "American International University-Bangladesh (AIUB)",
    years: "2022 – Present",
    // Add more courses here.
    coursework: ["Web Technologies", "Computer Vision & Pattern Recognition"],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    detail: "Science",
    school: "Bangladesh Navy College, Dhaka",
    years: "2021",
    coursework: [],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    detail: "Science",
    school: "Monipur High School & College",
    years: "2019",
    coursework: [],
  },
];

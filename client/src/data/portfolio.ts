/*
 * ============================================================================
 * askSuraj Portfolio Data
 * Customized for Suraj Kumar Singh — Software Developer & AI/ML Engineer
 * ============================================================================
 */

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
  logo?: string;
  color: string;
  /** Question asked when this employer is clicked in the dossier timeline */
  askPrompt: string;
}

export interface Skill {
  name: string;
  category: "ai" | "fullstack" | "fde";
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export const PROFILE = {
  name: "Suraj Kumar Singh",
  fullName: "Suraj Kumar Singh",
  nickname: "Suraj",
  title: "Software Developer | AI/ML Engineer",
  tagline: "Engineering intelligent solutions. Building software that matters.",
  summary:
    "I'm Suraj Kumar Singh, a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at GLA University, Mathura. I'm a Software Developer and AI/ML enthusiast with hands-on internship experience in web development and experience building full-stack applications, AI-powered products, and machine learning solutions. I enjoy working across the software development lifecycle, from designing interfaces and developing backend systems to integrating APIs, databases, and intelligent AI capabilities. My goal is to build scalable, impactful software products that solve real-world problems.",
  location: "Mathura, Uttar Pradesh, India",
  email: "surajsinghchauhan1709@gmail.com",
  linkedin: "https://www.linkedin.com/in/suraj-singh-a16172382/",
  github: "https://github.com/surajsrox",
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Quickranks Digital Solutions",
    askPrompt: "Tell me about his internship at Quickranks Digital Solutions",
    role: "Web Developer Intern",
    location: "Noida, Uttar Pradesh, India",
    period: "Jun 2026 — Jul 2026 (2 Months)",
    color: "#E60000",
    bullets: [
      "Worked on web application development and operational workflows, developing, testing, and deploying production web applications.",
      "Developed BrokerCRM, a real estate brokerage CRM dashboard focusing on lead management, administrative workflows, and modern web application development using Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Neon, Prisma, and n8n.",
      "Supported API integrations and workflow automation while collaborating with the development team on technical implementations.",
    ],
  },
];

export const SKILLS: Skill[] = [
  // AI & Machine Learning
  { name: "Machine Learning", category: "ai" },
  { name: "NLP", category: "ai" },
  { name: "Generative AI", category: "ai" },
  { name: "LangChain", category: "ai" },
  { name: "RAG", category: "ai" },
  { name: "Embeddings", category: "ai" },
  { name: "Whisper / faster-whisper", category: "ai" },
  { name: "Scikit-learn", category: "ai" },
  { name: "TF-IDF", category: "ai" },
  { name: "NLTK", category: "ai" },
  // Full-Stack, Backend & Databases
  { name: "Python", category: "fullstack" },
  { name: "Java", category: "fullstack" },
  { name: "JavaScript", category: "fullstack" },
  { name: "TypeScript", category: "fullstack" },
  { name: "SQL", category: "fullstack" },
  { name: "React.js / React 19", category: "fullstack" },
  { name: "Next.js", category: "fullstack" },
  { name: "HTML5 & CSS3", category: "fullstack" },
  { name: "Tailwind CSS", category: "fullstack" },
  { name: "Django", category: "fullstack" },
  { name: "Node.js", category: "fullstack" },
  { name: "Express.js", category: "fullstack" },
  { name: "REST APIs", category: "fullstack" },
  { name: "PostgreSQL", category: "fullstack" },
  { name: "Supabase", category: "fullstack" },
  { name: "Neon", category: "fullstack" },
  { name: "Prisma", category: "fullstack" },
  // Developer Tools & Workflow
  { name: "Git", category: "fde" },
  { name: "GitHub", category: "fde" },
  { name: "VS Code", category: "fde" },
  { name: "Streamlit", category: "fde" },
  { name: "n8n", category: "fde" },
];

export const EDUCATION: Education[] = [
  {
    school: "GLA University, Mathura, Uttar Pradesh",
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    year: "Expected 2028",
  },
];

export interface Award {
  title: string;
  org: string;
  year: string;
  description: string;
}

export const AWARDS: Award[] = [];

export interface Talk {
  title: string;
  venue: string;
  year: string;
  description: string;
}

export const TALKS: Talk[] = [];

export interface Highlight {
  metric: string;
  label: string;
  context: string;
  /** Question asked when this metric is clicked */
  prompt: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { metric: "5+", label: "AI & Full-Stack Projects", context: "Portfolio", prompt: "Tell me about his featured projects" },
  { metric: "2028", label: "B.Tech CSE (AI & ML)", context: "GLA University", prompt: "What's his education background?" },
  { metric: "2 mos", label: "Web Dev Internship", context: "Quickranks Digital", prompt: "Tell me about his internship at Quickranks Digital Solutions" },
  { metric: "25+", label: "Core Technologies", context: "AI, Web & DB", prompt: "What's his tech stack?" },
];

/** The four metrics shown as proof on the home page and the portfolio header */
export const HEADLINE_HIGHLIGHTS = HIGHLIGHTS.slice(0, 4);

// Prompt cards on the home page — labelled starting questions
export const PROMPT_CARDS = [
  { label: "Role", question: "What's his internship experience?" },
  { label: "Projects", question: "Tell me about BrokerCRM and SpeechBloom AI" },
  { label: "AI / ML", question: "What's his experience with AI and ML?" },
  { label: "Skills", question: "What's his tech stack?" },
];

// Generative UI chips — trigger interactive components
export const GENERATIVE_CHIPS = [
  "✦ Career timeline",
  "✦ Tech stack",
  "✦ Key metrics",
  "✦ Education",
];

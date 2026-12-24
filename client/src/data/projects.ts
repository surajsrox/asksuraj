/*
 * Projects shown on the Portfolio page for Suraj Kumar Singh.
 */

interface ProjectLinks {
  /** Live site, when one is up */
  demoUrl?: string;
  /** Public repository; omitted for private ones */
  repoUrl?: string;
  /** True when the code is in a private repository */
  isPrivate?: boolean;
}

export interface FeaturedProject extends ProjectLinks {
  title: string;
  description: string;
  tags: string[];
  tech: string[];
  image: string;
}

export interface LinkedProject extends ProjectLinks {
  title: string;
  description: string;
  tags: string[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: "BrokerCRM",
    description:
      "A real estate brokerage CRM and administrative dashboard built to manage brokerage workflows, lead management, and provide a centralized management interface.",
    tags: ["Full-Stack", "Web"],
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Neon", "n8n"],
    image: "",
    demoUrl: "https://realstate-admin-dashboardwork.vercel.app",
    repoUrl: "https://github.com/surajsrox/realstateAdminDashboardwork",
  },
  {
    title: "SpeechBloom AI",
    description:
      "An AI-powered multilingual speech therapy assistant designed to support English and Hindi speech recognition and pronunciation practice.",
    tags: ["AI", "Speech"],
    tech: ["Python", "Django", "faster-whisper", "Whisper", "Supabase"],
    image: "",
  },
  {
    title: "Plagiarism Detection",
    description:
      "A software project focused on detecting plagiarism and identifying similarities between textual content using NLP and text analysis.",
    tags: ["AI", "NLP"],
    tech: ["Python", "NLP", "Text Analysis"],
    image: "",
    repoUrl: "https://github.com/surajsrox/plagiarism",
  },
  {
    title: "AI Fashion Sustainability Predictor",
    description:
      "An AI-powered project focused on fashion sustainability prediction and exploring how machine learning can support more sustainable fashion decisions.",
    tags: ["AI", "ML"],
    tech: ["Python", "Machine Learning"],
    image: "",
    repoUrl: "https://github.com/surajsrox/ai-fashion-sustainability-predictor",
  },
  {
    title: "Fake News Detection Using NLP",
    description:
      "A machine learning application that classifies news content as fake or genuine using natural language processing techniques.",
    tags: ["ML", "NLP"],
    tech: ["Python", "Pandas", "Scikit-learn", "NLTK", "TF-IDF", "Logistic Regression", "Streamlit"],
    image: "",
  },
];

export const GAME_PROJECTS: LinkedProject[] = [];

export const SIDE_PROJECTS: LinkedProject[] = [];

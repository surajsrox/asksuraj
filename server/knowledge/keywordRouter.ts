/**
 * Keyword Router — Deterministic routing for explicit queries.
 * Captures unambiguous queries (contact, resume, GitHub, tech stack)
 * and returns pre-formatted responses instantly. Zero LLM calls.
 *
 * If no keyword match → returns null → falls through to semantic retrieval.
 */

export interface StructuredMatch {
  category: string;
  response: string;
}

const TOOL_MAP: Array<{ keywords: string[]; match: StructuredMatch }> = [
  {
    keywords: ["email", "mail", "reach out", "contact him", "contact info", "get in touch", "contact suraj"],
    match: {
      category: "contact",
      response: "You can reach Suraj at [surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com), connect on [LinkedIn](https://www.linkedin.com/in/suraj-singh-a16172382/), or view his work on [GitHub](https://github.com/surajsrox).",
    },
  },
  {
    keywords: ["github", "repo", "source code", "open source"],
    match: {
      category: "github",
      response: "Suraj's GitHub is [github.com/surajsrox](https://github.com/surajsrox). Public repositories include [BrokerCRM](https://github.com/surajsrox/realstateAdminDashboardwork) ([Live Demo](https://realstate-admin-dashboardwork.vercel.app)), [Plagiarism Detection](https://github.com/surajsrox/plagiarism), and [AI Fashion Sustainability Predictor](https://github.com/surajsrox/ai-fashion-sustainability-predictor).",
    },
  },
  {
    keywords: ["resume", "cv", "download cv", "pdf", "download his"],
    match: {
      category: "resume",
      response: "You can download Suraj's CV with the **Download CV** button below. It covers his internship at Quickranks Digital Solutions, his AI/ML & full-stack projects, technical skills, and B.Tech CSE (AI & ML) at GLA University.",
    },
  },
  {
    keywords: ["linkedin", "connect with him"],
    match: {
      category: "linkedin",
      response: "Suraj's LinkedIn is [linkedin.com/in/suraj-singh-a16172382](https://www.linkedin.com/in/suraj-singh-a16172382/). You can also reach him by email at [surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com) or on [GitHub](https://github.com/surajsrox).",
    },
  },
  {
    keywords: ["location", "where is he based", "which country", "which city", "mathura", "india"],
    match: {
      category: "location",
      response: "Suraj is based in **Mathura, Uttar Pradesh, India**, where he is pursuing his B.Tech in Computer Science and Engineering (AI & ML) at GLA University. He completed his internship in Noida, Uttar Pradesh.",
    },
  },
  {
    keywords: ["tech stack", "technologies he uses", "what languages does he know", "what tools"],
    match: {
      category: "techstack",
      response: "**AI & Machine Learning:** Machine Learning, NLP, Generative AI, LangChain, RAG, Embeddings, Whisper / faster-whisper, Scikit-learn, TF-IDF, NLTK\n\n**Full-Stack, Backend & Databases:** Python, Java, JavaScript, TypeScript, SQL, React.js / React 19, Next.js, HTML5, CSS3, Tailwind CSS, Django, Node.js, Express.js, REST APIs, PostgreSQL, Supabase, Neon, Prisma\n\n**Developer Tools & Workflow:** Git, GitHub, VS Code, Streamlit, n8n",
    },
  },
  {
    keywords: ["brokercrm", "real estate", "brokerage"],
    match: {
      category: "brokercrm",
      response: "**BrokerCRM** is a full-stack real estate brokerage CRM and administrative dashboard Suraj built during his internship at Quickranks Digital Solutions.\n\n- **Focus:** Lead management, brokerage workflows, and a centralized management interface.\n- **Tech Stack:** Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon, and n8n.\n- **Links:** [Live Demo](https://realstate-admin-dashboardwork.vercel.app) · [GitHub](https://github.com/surajsrox/realstateAdminDashboardwork)",
    },
  },
  {
    keywords: ["speechbloom", "speech therapy", "whisper", "hindi"],
    match: {
      category: "speechbloom",
      response: "**SpeechBloom AI** is an AI-powered multilingual speech therapy assistant Suraj built to support **English and Hindi** speech recognition and pronunciation practice.\n\n- **Tech Stack:** Python, Django, faster-whisper, Whisper, and Supabase.",
    },
  },
  {
    keywords: ["featured project", "what projects", "projects has he built", "projects has suraj built"],
    match: {
      category: "projects",
      response: "Here are Suraj's featured projects:\n\n1. **BrokerCRM** *(Full-Stack Web)* — Real estate brokerage CRM & admin dashboard (Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon, n8n). [Live Demo](https://realstate-admin-dashboardwork.vercel.app) · [GitHub](https://github.com/surajsrox/realstateAdminDashboardwork)\n2. **SpeechBloom AI** *(AI & Speech)* — Multilingual speech therapy assistant supporting English and Hindi (Python, Django, faster-whisper, Whisper, Supabase).\n3. **Plagiarism Detection** *(AI & NLP)* — Textual similarity and plagiarism detection software. [GitHub](https://github.com/surajsrox/plagiarism)\n4. **AI Fashion Sustainability Predictor** *(AI & ML)* — Machine learning project supporting sustainable fashion decisions. [GitHub](https://github.com/surajsrox/ai-fashion-sustainability-predictor)\n5. **Fake News Detection Using NLP** *(ML & NLP)* — Classifies news content as fake or genuine (Python, Pandas, Scikit-learn, NLTK, TF-IDF, Logistic Regression, Streamlit).",
    },
  },
  {
    keywords: ["hire", "why hire", "should i hire", "why should", "value proposition", "elevator pitch"],
    match: {
      category: "why_hire",
      response: "**Why hire Suraj?**\n\n- **Full-Stack Delivery:** Hands-on internship experience at **Quickranks Digital Solutions** building production web applications and **BrokerCRM** (Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon, n8n).\n- **Applied AI & ML:** Built **SpeechBloom AI** (English/Hindi speech therapy with Whisper & Django), **Plagiarism Detection**, **AI Fashion Sustainability Predictor**, and **Fake News Detection Using NLP**.\n- **Strong CS Foundation:** B.Tech in Computer Science and Engineering (AI & ML specialization) at **GLA University, Mathura** (Expected 2028).\n- **End-to-End Mindset:** Comfortable across UI/UX, backend APIs, databases, and AI/ML integration.\n\nReach Suraj at [surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com).",
    },
  },
  {
    keywords: ["internship", "quickranks", "current role", "where does he work", "work experience"],
    match: {
      category: "current_role",
      response: "Suraj worked as a **Web Developer Intern at Quickranks Digital Solutions** in Noida, Uttar Pradesh, India (2 months, starting June 2026).\n\n- Worked on web application development, operational workflows, testing, and deployment.\n- Built **BrokerCRM**, a real estate brokerage CRM dashboard for lead management and administrative workflows using **Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Neon, Prisma, and n8n**.\n- Supported API integrations and workflow automation.",
    },
  },
  {
    keywords: ["looking for", "what kind of role", "career interest", "career objective", "interested in", "goal"],
    match: {
      category: "role_interest",
      response: "Suraj is interested in **Software Engineering, AI Engineering, Generative AI & LLMs, Full-Stack Development, Machine Learning, and Backend Engineering**. His goal is to combine software engineering expertise with artificial intelligence to build scalable, meaningful products.",
    },
  },
  {
    keywords: ["who is suraj", "tell me about suraj", "introduce suraj", "suraj kumar", "about him"],
    match: {
      category: "who_is_suraj",
      response: "**Suraj Kumar Singh** is a **Software Developer & AI/ML Engineer** and a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at **GLA University, Mathura** (Expected 2028).\n\nHe has hands-on internship experience as a **Web Developer Intern at Quickranks Digital Solutions** (Noida) and has built full-stack and AI/ML projects including **BrokerCRM**, **SpeechBloom AI**, **Plagiarism Detection**, **AI Fashion Sustainability Predictor**, and **Fake News Detection Using NLP**.",
    },
  },
  {
    keywords: [
      "what is asksuraj", "what's asksuraj", "about asksuraj", "about this site", "about this website",
      "what is this", "what does this site do", "what is this chatbot",
      "who made this", "who built this", "how was this built",
      "what are you", "who are you", "are you an ai", "are you a bot",
      "what model are you", "what model is this", "what llm", "which ai",
    ],
    match: {
      category: "self_identification",
      response: "**askSuraj** is Suraj Kumar Singh's AI-powered portfolio website. It's a chat-first interface where recruiters, hiring managers, and visitors can ask questions about Suraj's internship experience, technical skills, education, and AI/ML & full-stack projects.\n\nYou're talking to the AI assistant trained on Suraj's portfolio data!",
    },
  },
  // ✦ Generative UI chip routes
  {
    keywords: ["\u2726 career timeline", "show me his career timeline"],
    match: {
      category: "generative_timeline",
      response: "Here is Suraj's professional experience:\n\n**Quickranks Digital Solutions** — Web Developer Intern (Jun 2026 — Jul 2026, 2 Months · Noida, India)\nWorked on web application development, operational workflows, API integrations, and workflow automation. Developed **BrokerCRM**, a real estate brokerage CRM dashboard using Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Neon, Prisma, and n8n.",
    },
  },
  {
    keywords: ["\u2726 tech stack", "what's his tech stack"],
    match: {
      category: "generative_skills",
      response: "Here is Suraj's technical stack:\n\n**AI & Machine Learning:**\nMachine Learning, NLP, Generative AI, LangChain, RAG, Embeddings, Whisper / faster-whisper, Scikit-learn, TF-IDF, NLTK\n\n**Full-Stack, Backend & Databases:**\nPython, Java, JavaScript, TypeScript, SQL, React.js / React 19, Next.js, HTML5, CSS3, Tailwind CSS, Django, Node.js, Express.js, REST APIs, PostgreSQL, Supabase, Neon, Prisma\n\n**Developer Tools & Workflow:**\nGit, GitHub, VS Code, Streamlit, n8n",
    },
  },
  {
    keywords: ["\u2726 key metrics", "what are his key achievements", "what are his key metrics"],
    match: {
      category: "generative_metrics",
      response: "Suraj's portfolio highlights:\n\n| Highlight | Detail | Context |\n|--------|-------|---------|\n| Featured Projects | 5+ | Full-Stack Web, Speech AI, NLP & ML |\n| Education | B.Tech CSE (AI & ML) | GLA University, Mathura (Expected 2028) |\n| Internship | 2 Months | Web Developer Intern at Quickranks Digital Solutions |\n| Core Technologies | 25+ | Python, TypeScript, Next.js, Django, LangChain, PostgreSQL |",
    },
  },
  {
    keywords: ["\u2726 education", "where did he study", "education background"],
    match: {
      category: "generative_education",
      response: "Suraj's academic background:\n\n**GLA University, Mathura, Uttar Pradesh**\nBachelor of Technology (B.Tech) in Computer Science and Engineering\nSpecialization: Artificial Intelligence and Machine Learning\nExpected Graduation: 2028",
    },
  },
];

/**
 * Check if a query matches any deterministic tool.
 * Returns the pre-formatted response or null (fall through to semantic).
 */
export function keywordRoute(query: string): StructuredMatch | null {
  const lower = query.toLowerCase();
  for (const { keywords, match } of TOOL_MAP) {
    if (keywords.some(kw => lower.includes(kw))) {
      return match;
    }
  }
  return null;
}

/*
 * ============================================================================
 * askSuraj Chat Engine — Client-side offline fallback responses
 * Used if the server cannot be reached.
 * ============================================================================
 */

interface ChatResponse {
  text: string;
  toolUse?: { action: string; status: string };
  showProfileImage?: boolean;
}

const KNOWLEDGE_BASE: Record<string, ChatResponse> = {
  internship: {
    text: `Suraj worked as a **Web Developer Intern at Quickranks Digital Solutions** in Noida, Uttar Pradesh, India (2 months, starting June 2026).

Key responsibilities and deliverables:
- Worked on web application development and operational workflows—developing, testing, and deploying production web applications.
- Developed **BrokerCRM**, a real estate brokerage CRM dashboard focusing on lead management and administrative workflows using **Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Neon, Prisma, and n8n**.
- Supported API integrations and workflow automation while collaborating closely with the development team.`,
  },

  brokercrm: {
    text: `**BrokerCRM** is a full-stack real estate brokerage CRM and administrative dashboard built by Suraj during his internship at Quickranks Digital Solutions.

- **Focus:** Lead management, brokerage workflows, and a centralized administrative interface.
- **Tech Stack:** Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon, and n8n.
- **Links:** [Live Demo](https://realstate-admin-dashboardwork.vercel.app) · [GitHub](https://github.com/surajsrox/realstateAdminDashboardwork)`,
  },

  speechbloom: {
    text: `**SpeechBloom AI** is an AI-powered multilingual speech therapy assistant built by Suraj to support **English and Hindi** speech recognition and pronunciation practice.

- **Tech Stack:** Python, Django, faster-whisper, Whisper, and Supabase.`,
  },

  projects: {
    text: `Here are Suraj's featured projects:

1. **BrokerCRM** *(Full-Stack Web)* — Real estate brokerage CRM & admin dashboard built with Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon, and n8n. ([Live Demo](https://realstate-admin-dashboardwork.vercel.app) · [GitHub](https://github.com/surajsrox/realstateAdminDashboardwork))
2. **SpeechBloom AI** *(AI & Speech)* — Multilingual speech therapy assistant supporting English and Hindi pronunciation practice (Python, Django, faster-whisper, Whisper, Supabase).
3. **Plagiarism Detection** *(AI & NLP)* — Text analysis tool for detecting plagiarism and textual similarity. ([GitHub](https://github.com/surajsrox/plagiarism))
4. **AI Fashion Sustainability Predictor** *(AI & ML)* — Machine learning project supporting sustainable fashion decisions. ([GitHub](https://github.com/surajsrox/ai-fashion-sustainability-predictor))
5. **Fake News Detection Using NLP** *(ML & NLP)* — Classifies news as fake or genuine using Python, Pandas, Scikit-learn, NLTK, TF-IDF, Logistic Regression, and Streamlit.`,
  },

  ai: {
    text: `Suraj specializes in **AI, Machine Learning, NLP, and Generative AI**, combining software engineering with intelligent capabilities:

- **Generative AI & LLM Tooling:** LangChain, RAG, Embeddings, Whisper / faster-whisper.
- **Machine Learning & NLP:** Scikit-learn, TF-IDF, NLTK, Logistic Regression, Pandas.
- **Applied AI Projects:** Built **SpeechBloom AI** (English & Hindi speech therapy), **Plagiarism Detection**, **AI Fashion Sustainability Predictor**, and **Fake News Detection Using NLP**.`,
  },

  stack: {
    text: `**AI & Machine Learning:** Machine Learning, NLP, Generative AI, LangChain, RAG, Embeddings, Whisper / faster-whisper, Scikit-learn, TF-IDF, NLTK

**Full-Stack, Backend & Databases:** Python, Java, JavaScript, TypeScript, SQL, React.js / React 19, Next.js, HTML5, CSS3, Tailwind CSS, Django, Node.js, Express.js, REST APIs, PostgreSQL, Supabase, Neon, Prisma

**Developer Tools & Workflow:** Git, GitHub, VS Code, Streamlit, n8n`,
  },

  education: {
    text: `Suraj is pursuing a **Bachelor of Technology (B.Tech) in Computer Science and Engineering** with a specialization in **Artificial Intelligence and Machine Learning** at **GLA University, Mathura, Uttar Pradesh** (Expected Graduation: **2028**).`,
  },

  whyhire: {
    text: `Suraj Kumar Singh is a **Software Developer & AI/ML Engineer** who bridges full-stack product engineering with applied AI:

- **Full-Stack Delivery:** Experience shipping production web apps and CRM workflows (**BrokerCRM** at Quickranks Digital Solutions) using Next.js, React 19, TypeScript, PostgreSQL, Prisma, and n8n.
- **Applied AI & ML:** Hands-on projects across speech AI (**SpeechBloom AI** with Whisper/Django), NLP (**Fake News Detection**, **Plagiarism Detection**), and ML (**AI Fashion Sustainability Predictor**).
- **Strong CS Foundation:** B.Tech CSE (AI & ML) at GLA University, Mathura, with a focus on building scalable, real-world software.`,
  },

  contact: {
    text: `You can reach Suraj at **[surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com)**, connect on **[LinkedIn](https://www.linkedin.com/in/suraj-singh-a16172382/)**, or explore his code on **[GitHub](https://github.com/surajsrox)**.`,
  },

  hello: {
    text: `Hi! I'm **askSuraj**, an AI assistant trained on **Suraj Kumar Singh's** portfolio. Ask me about his internship at **Quickranks Digital Solutions**, projects like **BrokerCRM** and **SpeechBloom AI**, his **AI/ML & full-stack tech stack**, or his **education at GLA University**!`,
  },
};

const KEYWORD_MAP: Record<string, string[]> = {
  internship: ["quickranks", "intern", "internship", "noida", "experience", "role", "current"],
  brokercrm: ["brokercrm", "real estate", "brokerage", "crm"],
  speechbloom: ["speechbloom", "speech", "whisper", "therapy", "hindi"],
  projects: ["project", "built", "plagiarism", "fake news", "fashion", "sustainability"],
  ai: ["ai", "ml", "machine learning", "nlp", "generative", "langchain", "rag", "embeddings"],
  stack: ["stack", "tech", "technology", "tools", "framework", "skill", "language", "python", "react", "next"],
  education: ["education", "university", "degree", "gla", "mathura", "b.tech", "study"],
  whyhire: ["hire", "why", "career", "interest", "goal", "objective", "who is suraj", "about suraj"],
  contact: ["contact", "email", "github", "reach", "location", "where"],
  hello: ["hello", "hi", "hey", "help", "what can", "start"],
};

function findBestMatch(query: string): string {
  const lower = query.toLowerCase();
  let bestKey = "";
  let bestScore = 0;

  for (const [key, keywords] of Object.entries(KEYWORD_MAP)) {
    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        const score = keyword.length;
        if (score > bestScore) {
          bestScore = score;
          bestKey = key;
        }
      }
    }
  }

  return bestKey;
}

const UNKNOWN_RESPONSE: ChatResponse = {
  text: `That's a great question! You can reach Suraj directly at **[surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com)** or check out his **[GitHub](https://github.com/surajsrox)**.

In the meantime, I can tell you about:
- His **Web Developer Internship** at **Quickranks Digital Solutions**
- His featured projects: **BrokerCRM**, **SpeechBloom AI**, **Plagiarism Detection**, **AI Fashion Sustainability Predictor**, and **Fake News Detection**
- His **AI/ML & Full-Stack tech stack**
- His **B.Tech CSE (AI & ML)** studies at **GLA University, Mathura**`,
};

export function getResponse(query: string): ChatResponse {
  const key = findBestMatch(query);
  if (!key) return UNKNOWN_RESPONSE;
  return KNOWLEDGE_BASE[key] || UNKNOWN_RESPONSE;
}

// Simulate tool use for resume requests
export function shouldSimulateToolUse(query: string): boolean {
  const lower = query.toLowerCase();
  return (
    lower.includes("resume") ||
    lower.includes("cv") ||
    lower.includes("download") ||
    lower.includes("pdf") ||
    lower.includes("document")
  );
}

export function getToolUseResponse(): ChatResponse {
  return {
    text: `Here's Suraj's latest CV. You can download the PDF directly with the **Download CV** button below.

For any opportunities or questions, reach out at **[surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com)**.`,
    toolUse: {
      action: "Retrieving document...",
      status: "Resume loaded successfully",
    },
  };
}

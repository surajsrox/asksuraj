/*
 * Contextual follow-up suggestions based on the last topic discussed.
 * Shown after each AI response to keep the conversation flowing.
 */

const FOLLOW_UP_MAP: Record<string, string[]> = {
  internship: [
    "Tell me about BrokerCRM",
    "What's his tech stack?",
    "✦ Career timeline",
  ],
  brokercrm: [
    "Tell me about SpeechBloom AI",
    "Tell me about his internship at Quickranks",
    "✦ Tech stack",
  ],
  speechbloom: [
    "Tell me about BrokerCRM",
    "What other AI/ML projects has he built?",
    "✦ Key metrics",
  ],
  ai: [
    "Tell me about SpeechBloom AI",
    "Tell me about Fake News Detection and Plagiarism Detection",
    "✦ Tech stack",
  ],
  projects: [
    "Tell me about BrokerCRM",
    "Tell me about SpeechBloom AI",
    "What's his GitHub?",
  ],
  stack: [
    "Tell me about BrokerCRM",
    "What's his experience with AI and ML?",
    "What's his education background?",
  ],
  education: [
    "Tell me about his internship at Quickranks",
    "What projects has he built?",
    "✦ Tech stack",
  ],
  looking: [
    "What's his experience with AI and ML?",
    "Tell me about his featured projects",
    "How can I contact Suraj?",
  ],
  contact: [
    "Tell me about his featured projects",
    "What's his tech stack?",
    "✦ Career timeline",
  ],
  hello: [
    "What's his internship experience?",
    "Tell me about BrokerCRM and SpeechBloom AI",
    "What's his tech stack?",
  ],
};

// Default follow-ups if no specific match
const DEFAULT_FOLLOW_UPS = [
  "What's his experience with AI and ML?",
  "✦ Career timeline",
  "✦ Tech stack",
];

export function getFollowUps(lastQuery: string): string[] {
  const lower = lastQuery.toLowerCase();

  // Try to match the topic from the query
  for (const [key, keywords] of Object.entries(KEYWORD_TO_TOPIC)) {
    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        return FOLLOW_UP_MAP[key] || DEFAULT_FOLLOW_UPS;
      }
    }
  }

  return DEFAULT_FOLLOW_UPS;
}

const KEYWORD_TO_TOPIC: Record<string, string[]> = {
  internship: ["quickranks", "intern", "internship", "noida", "crm"],
  brokercrm: ["brokercrm", "real estate", "brokerage", "next.js", "prisma", "neon"],
  speechbloom: ["speechbloom", "speech", "whisper", "therapy", "hindi"],
  ai: ["ai", "ml", "machine learning", "nlp", "generative", "langchain", "rag", "fake news", "plagiarism", "sustainability"],
  projects: ["project", "built", "portfolio"],
  stack: ["stack", "tech", "technology", "tools", "framework", "skill", "language"],
  education: ["education", "university", "degree", "gla", "mathura", "b.tech"],
  looking: ["looking", "opportunity", "role", "career", "interest", "hire", "goal"],
  contact: ["contact", "email", "github", "reach", "connect"],
  hello: ["hello", "hi", "hey", "help"],
};

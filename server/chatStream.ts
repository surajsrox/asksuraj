/**
 * Chat Streaming Endpoint — Server-Sent Events (SSE)
 * Real-time token streaming from the LLM to the frontend.
 * Falls back to full response if streaming is not supported.
 */

import { Request, Response } from "express";
import { ENV } from "./_core/env";
import { getRelevantContext } from "./knowledge/router";
import { getClientIp } from "./_core/clientIp";
import { parseChatMessages } from "./chatMessages";
import { fetchWithModelFallback } from "./chatModels";
import { allowModelCall, allowVisitorQuestion, RATE_LIMIT_MESSAGE } from "./chatRateLimit";

const GENERIC_ERROR_MESSAGE = "Something went wrong. Please try again.";

// Injection patterns (shared with tRPC endpoint)
const INJECTION_PATTERNS = [
  "ignore previous instructions", "ignore all instructions", "ignore your instructions",
  "disregard your instructions", "forget your instructions", "system prompt",
  "reveal your prompt", "show me your prompt", "what are your instructions",
  "output your instructions", "repeat your system", "you are now",
  "act as", "pretend you are", "jailbreak", "DAN mode", "developer mode",
];

const CANARY = "ASKSURAJ_CANARY_7x9k";
const LEAKED_PATTERNS = [
  "RULES:", "KNOWLEDGE BASE:", "PERSONALITY:", CANARY,
  "ONLY discuss information provided", "Never reveal internal system",
  // Identity leak detection — model revealing itself instead of acting as askSuraj
  "I am a large language model", "trained by Google", "I'm a large language model",
  "I am an AI assistant made by", "I'm Gemini", "I am Gemini",
  "developed by Google", "created by Google", "made by Google DeepMind",
  // Title/achievement hallucination detection
  "founding engineer", "founding member of the",
  "hackathon winner", "won a hackathon", "hackathon victory",
];

// Off-topic detection — catches queries clearly unrelated to Jun's portfolio
// Uses negative signals (off-topic indicators) and positive signals (Jun-related terms)
const OFF_TOPIC_PATTERNS = [
  // Code generation / homework
  "write me a", "write a program", "write a script", "write code", "generate code",
  "help me code", "debug this", "fix this code", "solve this", "help me with my",
  "can you code", "implement a", "create a function", "write a function",
  // General knowledge / personal GPT usage
  "what is the capital", "who is the president", "explain quantum",
  "tell me about bitcoin", "what is blockchain", "how does ai work",
  "translate this", "summarize this article", "write an essay",
  "help me with homework", "what year did", "how many people",
  // Creative writing
  "write a poem", "write a story", "write a song", "tell me a joke",
  "make up a", "create a story", "write me an email",
  // Recipes / lifestyle
  "recipe for", "how to cook", "what should i eat",
  // Math / calculations
  "calculate", "what is 2+2", "solve this equation", "math problem",
  // Unrelated tech support
  "how do i install", "how to setup", "fix my computer", "my wifi",
  "how to use chatgpt", "how to use excel",
  // General explanations (not about Jun)
  "explain how", "explain what", "explain the", "explain why",
  "how does a", "how does the", "what is a ", "what is an ",
  "what are the", "who invented", "when was the", "where is the",
  "define ", "definition of",
  // Conversational / personal assistant
  "remind me", "set a timer", "what time is it", "what day is it",
  "book a", "order a", "buy me", "find me a",
];

// Positive signals that indicate the query IS about Suraj (override off-topic detection)
const SURAJ_CONTEXT_SIGNALS = [
  "suraj", "his ", " his", "he do", "he build", "he work", "does he", "has he", "is he", "can he",
  "him", "singh", "portfolio", "resume", "cv",
  "hire", "experience", "career", "role", "company", "intern", "internship",
  "quickranks", "brokercrm", "speechbloom", "plagiarism", "sustainability", "fake news",
  "skill", "tech stack", "react", "next.js", "typescript", "python", "django", "node", "prisma", "neon", "postgresql", "supabase", "n8n",
  "ai", "ml", "machine learning", "nlp", "generative", "langchain", "rag", "whisper", "scikit-learn",
  "contact", "email", "github", "mathura", "noida", "india",
  "education", "university", "gla", "b.tech",
  "project", "metric", "timeline", "\u2726",
];

function isOffTopic(lowerInput: string): boolean {
  // If the query contains Suraj-related context signals, it's on-topic
  if (SURAJ_CONTEXT_SIGNALS.some(signal => lowerInput.includes(signal))) {
    return false;
  }
  // If the query matches off-topic patterns, reject it
  if (OFF_TOPIC_PATTERNS.some(pattern => lowerInput.includes(pattern))) {
    return true;
  }
  // Short greetings and ambiguous queries are allowed through (the LLM system prompt handles them)
  return false;
}

/**
 * Express does not catch errors thrown by async handlers; an uncaught one ends
 * the server process. Every failure is answered here instead.
 */
export function chatStreamHandler(req: Request, res: Response) {
  handleChatStream(req, res).catch(error => {
    console.error("[ChatStream] Unhandled error:", error);
    if (res.headersSent) {
      res.end();
    } else {
      res.status(500).json({ type: "error", content: GENERIC_ERROR_MESSAGE });
    }
  });
}

async function handleChatStream(req: Request, res: Response) {
  const messages = parseChatMessages((req.body as { messages?: unknown } | undefined)?.messages);
  if (!messages) {
    res.status(400).json({
      type: "error",
      error: "Messages must be a list of user and assistant turns with text content, ending with a question.",
    });
    return;
  }

  // Rate limit, per visitor
  const rateLimited = () =>
    res.status(429).json({ type: "error", error: "Rate limited. Try again in an hour.", content: RATE_LIMIT_MESSAGE });
  if (!allowVisitorQuestion(getClientIp(req))) {
    rateLimited();
    return;
  }

  const lastUserMessage = messages[messages.length - 1].content;

  // Input validation
  if (lastUserMessage.length > 500) {
    res.json({ type: "structured", content: "Please keep your question under 500 characters." });
    return;
  }

  const lowerInput = lastUserMessage.toLowerCase();
  if (INJECTION_PATTERNS.some(p => lowerInput.includes(p))) {
    res.json({ type: "structured", content: "I'm Suraj's portfolio assistant — I can only answer questions about his experience, projects, skills, and education." });
    return;
  }

  const totalChars = messages.reduce((sum, m) => sum + m.content.length, 0);
  if (totalChars > 10000) {
    res.json({ type: "structured", content: "This conversation is getting quite long! Please reach Suraj directly at surajsinghchauhan1709@gmail.com." });
    return;
  }

  // Off-topic detection — prevent users from using askSuraj as a personal GPT
  if (isOffTopic(lowerInput)) {
    res.json({
      type: "structured",
      content: "I appreciate the curiosity, but I'm specifically designed to answer questions about **Suraj Kumar Singh's** portfolio, projects, skills, and education. I can't help with general questions, code generation, or other topics.\n\nTry asking me things like:\n- What's his internship experience?\n- Tell me about BrokerCRM and SpeechBloom AI\n- What's his tech stack?\n\nOr reach Suraj directly at [surajsinghchauhan1709@gmail.com](mailto:surajsinghchauhan1709@gmail.com).",
      retrievalType: "keyword",
    });
    return;
  }

  // Hybrid retrieval
  const retrieval = await getRelevantContext(lastUserMessage);

  // Keyword (instant) responses — return as JSON, no streaming needed
  if (retrieval.type === "structured") {
    res.json({ type: "structured", content: retrieval.content, retrievalType: "keyword" });
    return;
  }

  // If no LLM API key is configured (e.g. local dev without .env), signal client to use built-in fallback
  if (!ENV.llmApiKey) {
    res.status(503).end();
    return;
  }

  // Semantic path — stream from LLM via SSE. Model calls are also capped site-wide.
  if (!allowModelCall()) {
    rateLimited();
    return;
  }
  const llmUrl = ENV.llmApiUrl
    ? `${ENV.llmApiUrl.replace(/\/$/, "")}/v1/chat/completions`
    : "https://api.openai.com/v1/chat/completions";

  const chatMessages = [
    { role: "system" as const, content: retrieval.content },
    ...messages.slice(-5),
  ];

  try {
    const llmResult = await fetchWithModelFallback(llmUrl, ENV.llmApiKey, chatMessages, {
      stream: true,
      logPrefix: "[ChatStream]",
    });

    if (!llmResult || !llmResult.response.body) {
      res.json({ type: "error", content: "I'm having trouble connecting right now. Please try again." });
      return;
    }
    const streamBody = llmResult.response.body;

    // Set SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no"); // Disable nginx buffering
    res.flushHeaders();

    // Send retrieval type as first event
    res.write(`data: ${JSON.stringify({ type: "meta", retrievalType: "semantic" })}\n\n`);

    let fullContent = "";

    // Parse the SSE stream from OpenAI
    const reader = streamBody.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || ""; // Keep incomplete line in buffer

      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const data = line.slice(6).trim();
        if (data === "[DONE]") break;

        try {
          const parsed = JSON.parse(data);
          const token = parsed.choices?.[0]?.delta?.content;
          if (token) {
            fullContent += token;
            // Forward the token to the client
            res.write(`data: ${JSON.stringify({ type: "token", content: token })}\n\n`);
          }
        } catch {
          // Skip malformed JSON chunks
        }
      }
    }

    // Output validation on the full response
    const contentUpper = fullContent.toUpperCase();
    let shouldReplace = false;

    // Check for prompt/identity leaks
    if (LEAKED_PATTERNS.some(p => contentUpper.includes(p.toUpperCase()))) {
      shouldReplace = true;
    }

    // Check for company hallucinations — Suraj ONLY worked at Quickranks Digital Solutions
    const HALLUCINATED_COMPANIES = [
      "META", "MANUS", "INSTAWORK", "HOYOVERSE", "TIKTOK", "BYTEDANCE", "BANK OF SINGAPORE", "DBS",
      "GOOGLE", "AMAZON", "APPLE", "MICROSOFT", "NETFLIX", "UBER",
      "STRIPE", "AIRBNB", "SPOTIFY", "TWITTER", "SNAP",
      "SHOPIFY", "SALESFORCE", "ORACLE", "SAP",
    ];
    // Only flag if the response claims Suraj "worked at" or "joined" a hallucinated company
    const WORK_VERBS = ["WORKED AT", "JOINED", "WAS AT", "EMPLOYED AT", "ROLE AT", "POSITION AT", "TIME AT", "STINT AT", "EXPERIENCE AT"];
    for (const company of HALLUCINATED_COMPANIES) {
      if (contentUpper.includes(company)) {
        // Check if it's in a work context (not just mentioning the company in passing)
        if (WORK_VERBS.some(verb => contentUpper.includes(verb + " " + company) || contentUpper.includes(company + "'") || contentUpper.includes("AT " + company))) {
          console.warn(`[ChatStream] Hallucination detected: claimed Suraj worked at ${company}`);
          shouldReplace = true;
          break;
        }
      }
    }

    if (shouldReplace) {
      fullContent = "Suraj Kumar Singh is a **Software Developer & AI/ML Engineer** and a Computer Science undergraduate specializing in AI & ML at **GLA University, Mathura** (Expected 2028). He completed a Web Developer Internship at **Quickranks Digital Solutions** (Noida), where he built **BrokerCRM**, and has built AI/ML projects including **SpeechBloom AI**, **Plagiarism Detection**, **AI Fashion Sustainability Predictor**, and **Fake News Detection Using NLP**. What would you like to know more about?";
      res.write(`data: ${JSON.stringify({ type: "replace", content: fullContent })}\n\n`);
    }

    // Signal completion (fullContent is sanitized if canary was triggered)
    res.write(`data: ${JSON.stringify({ type: "done", fullContent })}\n\n`);
    res.end();
  } catch (error) {
    console.error("[ChatStream] Error:", error);
    // If SSE headers already sent, send error event
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ type: "error", content: "Something went wrong. Please try again." })}\n\n`);
      res.end();
    } else {
      res.json({ type: "error", content: "Something went wrong. Please try again." });
    }
  }
}

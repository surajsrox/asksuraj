# askSuraj — AI-Native Portfolio

> **Chat with an AI assistant trained on Suraj Kumar Singh's portfolio.** Ask it anything about his skills, internship, education, and projects.

**Live:** [asksuraj.onrender.com](https://asksuraj.onrender.com/) | **Source:** [github.com/surajsrox/asksuraj](https://github.com/surajsrox/asksuraj)

---

## What is askSuraj?

askSuraj is a chat-first AI portfolio for **Suraj Kumar Singh**, **Software Developer & AI/ML Engineer** (*Engineering intelligent solutions. Building software that matters.*), pursuing a B.Tech in Computer Science and Engineering (AI & ML) at **GLA University, Mathura** (Expected 2028).

Alongside the conversational interface, `/portfolio` provides a scannable dossier covering his internship at **Quickranks Digital Solutions**, technical skills (**AI & Machine Learning**, **Full-Stack, Backend & Databases**, **Developer Tools & Workflow**), featured projects, education, and contact links.

---

## Featured Projects

- **BrokerCRM** *(Full-Stack Web)* — Real estate brokerage CRM & admin dashboard built with Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon, and n8n. ([Live Demo](https://realstate-admin-dashboardwork.vercel.app) · [GitHub](https://github.com/surajsrox/realstateAdminDashboardwork))
- **SpeechBloom AI** *(AI & Speech)* — Multilingual speech therapy assistant supporting English and Hindi pronunciation practice (Python, Django, faster-whisper, Whisper, Supabase).
- **Plagiarism Detection** *(AI & NLP)* — Textual similarity and plagiarism detection software. ([GitHub](https://github.com/surajsrox/plagiarism))
- **AI Fashion Sustainability Predictor** *(AI & ML)* — Machine learning project supporting sustainable fashion decisions. ([GitHub](https://github.com/surajsrox/ai-fashion-sustainability-predictor))
- **Fake News Detection Using NLP** *(ML & NLP)* — Classifies news content as fake or genuine using Python, Pandas, Scikit-learn, NLTK, TF-IDF, Logistic Regression, and Streamlit.

---

## Architecture

A single Node.js process (Express 4 + tRPC 11) serves both the React 19 SPA and the backend API.

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS 4, Framer Motion, Wouter, Streamdown |
| Backend | Express 4 (`/api/chat/stream` SSE), tRPC 11 (`chat`, `track`, `admin`), Drizzle ORM |
| Knowledge & Routing | Hybrid keyword router + `server/knowledge/*.md` (copied into `dist/knowledge/` at build time) + built-in fallback responses |
| Testing | Vitest + TypeScript (`tsc --noEmit`) |
| Build & Deploy | Vite 7 + esbuild + Render (`render.yaml`) |

---

## Quick Start

```bash
git clone https://github.com/surajsrox/asksuraj.git
cd asksuraj && pnpm install

pnpm check      # TypeScript type-check
pnpm test       # Run Vitest unit tests
pnpm build      # Build client + server and copy server/knowledge/*.md to dist/knowledge
pnpm start      # Start production server
```

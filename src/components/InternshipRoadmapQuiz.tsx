import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type DomainId =
  | "ai-ml"
  | "fullstack-saas"
  | "ui-ux-design"
  | "performance-marketing"
  | "ai-video-reels"
  | "mobile-apps";

export type QuizDomainId =
  | "ai-ml"
  | "genai-llm"
  | "fullstack"
  | "backend-nodejs"
  | "frontend-reactjs"
  | "mern-stack";

export type CapabilityKey =
  | "analytical"
  | "engineering"
  | "creative"
  | "growth"
  | "execution";

export type SpecifiedPathId =
  | "undecided"
  | "ai-genai"
  | "fullstack-mern"
  | "frontend-react"
  | "backend-node";

export interface DomainSummary {
  id: DomainId;
  title: string;
  category: string;
  tagline: string;
  deliverable: string;
  skills: string[];
  roadmap: { phase: string; title: string; summary: string }[];
}

interface QuizDomain {
  id: QuizDomainId;
  title: string;
  tagline: string;
  deliverable: string;
  skills: string[];
  roadmap: { phase: string; title: string; summary: string }[];
  mappedApplyId: DomainId;
}

const QUIZ_DOMAINS: QuizDomain[] = [
  {
    id: "ai-ml",
    title: "AI / ML",
    tagline: "Build predictive models, data pipelines, and applied machine learning systems.",
    deliverable: "Trained ML pipeline with evaluation metrics and API endpoint.",
    skills: ["Python", "Scikit-learn", "Data Pipelines", "Model Evaluation"],
    roadmap: [
      { phase: "Phase 1", title: "Data & Feature Engineering", summary: "Clean datasets, exploratory analysis, and baseline models." },
      { phase: "Phase 2", title: "Model Training & Tuning", summary: "Train, validate, and optimize ML models on real data." },
      { phase: "Phase 3", title: "Deployment & Monitoring", summary: "Serve predictions via FastAPI and track model accuracy." },
    ],
    mappedApplyId: "ai-ml",
  },
  {
    id: "genai-llm",
    title: "Generative AI & LLM",
    tagline: "Design RAG pipelines, AI agents, prompt workflows, and LLM-powered apps.",
    deliverable: "Production RAG chatbot or multi-step AI agent with citations.",
    skills: ["LLMs", "RAG", "LangChain / Agents", "Vector DBs"],
    roadmap: [
      { phase: "Phase 1", title: "Prompting & Embeddings", summary: "Master structured outputs, chunking, and vector search." },
      { phase: "Phase 2", title: "RAG & Tool-Calling Agents", summary: "Build retrieval pipelines and autonomous tool-using agents." },
      { phase: "Phase 3", title: "Evaluation & Guardrails", summary: "Measure hallucination rates, latency, and ship to production." },
    ],
    mappedApplyId: "ai-ml",
  },
  {
    id: "fullstack",
    title: "Full Stack",
    tagline: "Architect end-to-end web applications from database schema to deployed UI.",
    deliverable: "Live full-stack SaaS web app with auth, database, and APIs.",
    skills: ["TypeScript", "React", "APIs & Auth", "PostgreSQL"],
    roadmap: [
      { phase: "Phase 1", title: "Architecture & Auth", summary: "Set up schema, authentication, and core API routes." },
      { phase: "Phase 2", title: "Core Product Features", summary: "Build interactive dashboards, forms, and state management." },
      { phase: "Phase 3", title: "Testing & Cloud Deploy", summary: "Optimize performance, handle edge cases, and deploy live." },
    ],
    mappedApplyId: "fullstack-saas",
  },
  {
    id: "backend-nodejs",
    title: "Backend (Node.js)",
    tagline: "Build scalable REST/GraphQL APIs, background jobs, and secure server logic.",
    deliverable: "Production Node.js API service with auth, caching, and docs.",
    skills: ["Node.js", "Express / Fastify", "REST APIs", "Databases"],
    roadmap: [
      { phase: "Phase 1", title: "API & Server Foundations", summary: "Design clean routes, middleware, and validation schemas." },
      { phase: "Phase 2", title: "Data, Auth & Queues", summary: "Implement JWT/session auth, DB queries, and async jobs." },
      { phase: "Phase 3", title: "Security & Scale", summary: "Add rate limiting, logging, error handling, and deploy." },
    ],
    mappedApplyId: "fullstack-saas",
  },
  {
    id: "frontend-reactjs",
    title: "Frontend (React.js)",
    tagline: "Craft fast, accessible, component-driven interfaces with modern React.",
    deliverable: "Responsive React.js web app with reusable UI components.",
    skills: ["React.js", "TypeScript", "Tailwind CSS", "State Management"],
    roadmap: [
      { phase: "Phase 1", title: "Component Architecture", summary: "Build reusable, accessible UI primitives and layouts." },
      { phase: "Phase 2", title: "State & API Integration", summary: "Connect live APIs, forms, routing, and optimistic UI." },
      { phase: "Phase 3", title: "Polish & Performance", summary: "Optimize bundle size, animations, and mobile responsiveness." },
    ],
    mappedApplyId: "fullstack-saas",
  },
  {
    id: "mern-stack",
    title: "MERN Stack",
    tagline: "Ship complete MongoDB, Express, React, and Node.js applications.",
    deliverable: "Full MERN web application deployed with live user workflows.",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    roadmap: [
      { phase: "Phase 1", title: "MongoDB & Express API", summary: "Model collections, build CRUD endpoints, and add auth." },
      { phase: "Phase 2", title: "React Client Integration", summary: "Connect React frontend to Express APIs with clean state." },
      { phase: "Phase 3", title: "Production Deployment", summary: "Harden security, optimize queries, and launch live." },
    ],
    mappedApplyId: "fullstack-saas",
  },
];

interface QuizOption {
  id: string;
  label: string;
  detail: string;
  domainWeights: Partial<Record<DomainId, number>>;
  capabilityWeights: Partial<Record<CapabilityKey, number>>;
}

interface QuizQuestion {
  id: number;
  phase: string;
  prompt: string;
  insight: string;
  options: QuizOption[];
}

const SPECIFIED_PATHS: {
  id: SpecifiedPathId;
  title: string;
  subtitle: string;
  boostDomains: QuizDomainId[];
}[] = [
  {
    id: "undecided",
    title: "Explore All Paths",
    subtitle: "Let the 25 questions evaluate all 6 domains equally.",
    boostDomains: [],
  },
  {
    id: "ai-genai",
    title: "AI / ML & GenAI",
    subtitle: "Machine learning, LLMs, RAG pipelines, and AI agents.",
    boostDomains: ["ai-ml", "genai-llm"],
  },
  {
    id: "fullstack-mern",
    title: "Full Stack & MERN",
    subtitle: "End-to-end web apps with React, Node.js, and databases.",
    boostDomains: ["fullstack", "mern-stack"],
  },
  {
    id: "frontend-react",
    title: "Frontend (React.js)",
    subtitle: "Modern React UI, components, state, and UX polish.",
    boostDomains: ["frontend-reactjs"],
  },
  {
    id: "backend-node",
    title: "Backend (Node.js)",
    subtitle: "APIs, server architecture, auth, and database logic.",
    boostDomains: ["backend-nodejs"],
  },
];

const CAPABILITY_LABELS: Record<
  CapabilityKey,
  { label: string; description: string }
> = {
  analytical: {
    label: "Analytical & Logic",
    description: "Breaking down complex problems, data, and root causes.",
  },
  engineering: {
    label: "Engineering & Systems",
    description: "Building reliable code, APIs, and automated workflows.",
  },
  creative: {
    label: "Visual & Creative",
    description: "Crafting intuitive interfaces, stories, and brand visuals.",
  },
  growth: {
    label: "Growth & Strategy",
    description: "Understanding users, funnels, metrics, and persuasion.",
  },
  execution: {
    label: "Execution & Ownership",
    description: "Shipping under deadlines, iterating, and taking initiative.",
  },
};

const QUESTIONS: QuizQuestion[] = [
  // Phase 1: Core Problem-Solving & Logic (Q1-Q5)
  {
    id: 1,
    phase: "1. Problem-Solving & Logic",
    prompt: "When you face a complex problem you have never seen before, what is your first instinct?",
    insight: "Reveals how you structure ambiguity and approach unfamiliar challenges.",
    options: [
      {
        id: "1a",
        label: "Break it into smaller logical steps and test hypotheses",
        detail: "Systematic debugging & architecture",
        domainWeights: { "fullstack-saas": 3, "ai-ml": 3, "mobile-apps": 2 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "1b",
        label: "Look at how users experience it and sketch a cleaner flow",
        detail: "Human-centered problem framing",
        domainWeights: { "ui-ux-design": 3, "mobile-apps": 2 },
        capabilityWeights: { creative: 3, analytical: 1 },
      },
      {
        id: "1c",
        label: "Check the numbers, audience behavior, and conversion drop-offs",
        detail: "Data-driven growth diagnosis",
        domainWeights: { "performance-marketing": 3, "ai-ml": 1 },
        capabilityWeights: { analytical: 2, growth: 3 },
      },
      {
        id: "1d",
        label: "Experiment with AI tools or scripts to automate a fast prototype",
        detail: "Rapid AI-first experimentation",
        domainWeights: { "ai-ml": 3, "ai-video-reels": 2 },
        capabilityWeights: { engineering: 2, execution: 2 },
      },
    ],
  },
  {
    id: 2,
    phase: "1. Problem-Solving & Logic",
    prompt: "Which type of puzzle or challenge genuinely excites you?",
    insight: "Identifies your natural cognitive reward loop.",
    options: [
      {
        id: "2a",
        label: "Making a slow system 10x faster and bug-free",
        detail: "Performance & backend optimization",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 2 },
        capabilityWeights: { engineering: 3, analytical: 2 },
      },
      {
        id: "2b",
        label: "Teaching a model or agent to understand messy real-world data",
        detail: "AI/ML & prompt/RAG engineering",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "2c",
        label: "Turning a confusing 5-step screen into an effortless 1-tap flow",
        detail: "UX simplification",
        domainWeights: { "ui-ux-design": 3, "mobile-apps": 1 },
        capabilityWeights: { creative: 3, analytical: 1 },
      },
      {
        id: "2d",
        label: "Finding the exact hook or ad angle that doubles click-through rate",
        detail: "Persuasion & market psychology",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 2 },
        capabilityWeights: { growth: 3, creative: 1 },
      },
    ],
  },
  {
    id: 3,
    phase: "1. Problem-Solving & Logic",
    prompt: "How comfortable are you working with spreadsheets, metrics, or structured data?",
    insight: "Measures quantitative comfort across engineering, AI, and marketing.",
    options: [
      {
        id: "3a",
        label: "Very comfortable — I like writing formulas, SQL, or Python scripts",
        detail: "Strong quantitative & code fluency",
        domainWeights: { "ai-ml": 3, "fullstack-saas": 2 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "3b",
        label: "Comfortable — I use metrics to judge campaign ROI and A/B tests",
        detail: "Growth & performance analytics",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { analytical: 2, growth: 3 },
      },
      {
        id: "3c",
        label: "Moderate — I prefer visual patterns and user feedback over raw tables",
        detail: "Qualitative & visual synthesis",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 2 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "3d",
        label: "I use data mainly to debug app crashes or API responses",
        detail: "Product & app diagnostics",
        domainWeights: { "mobile-apps": 3, "fullstack-saas": 2 },
        capabilityWeights: { engineering: 2, analytical: 2 },
      },
    ],
  },
  {
    id: 4,
    phase: "1. Problem-Solving & Logic",
    prompt: "When learning a brand-new tool or framework, how do you learn fastest?",
    insight: "Shows your learning velocity and self-reliance.",
    options: [
      {
        id: "4a",
        label: "Read the docs, inspect the architecture, and build a mini-project",
        detail: "Documentation-first builder",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3, "ai-ml": 2 },
        capabilityWeights: { engineering: 3, execution: 2 },
      },
      {
        id: "4b",
        label: "Reverse-engineer great designs or viral reels frame by frame",
        detail: "Visual deconstruction",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 3 },
        capabilityWeights: { creative: 3, analytical: 1 },
      },
      {
        id: "4c",
        label: "Run a small live test with real users or a tiny ad budget",
        detail: "Live market feedback",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
      {
        id: "4d",
        label: "Chain AI tools together and iterate on prompts until it works",
        detail: "AI-native prototyping",
        domainWeights: { "ai-ml": 3, "ai-video-reels": 2 },
        capabilityWeights: { engineering: 2, execution: 3 },
      },
    ],
  },
  {
    id: 5,
    phase: "1. Problem-Solving & Logic",
    prompt: "If a project requirement is vague, what do you do?",
    insight: "Tests initiative and clarity-seeking under real client conditions.",
    options: [
      {
        id: "5a",
        label: "Draft a quick wireframe or flowchart to align everyone visually",
        detail: "Visual alignment",
        domainWeights: { "ui-ux-design": 3, "fullstack-saas": 1 },
        capabilityWeights: { creative: 2, execution: 2 },
      },
      {
        id: "5b",
        label: "List technical constraints, edge cases, and data flow first",
        detail: "Technical scoping",
        domainWeights: { "fullstack-saas": 3, "ai-ml": 2, "mobile-apps": 2 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "5c",
        label: "Ask who the target audience is and what success metric matters",
        detail: "Outcome & ROI framing",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 1 },
        capabilityWeights: { growth: 3, analytical: 1 },
      },
      {
        id: "5d",
        label: "Build a rough working demo in 2 hours so people can react to it",
        detail: "Bias toward shipping",
        domainWeights: { "mobile-apps": 2, "fullstack-saas": 2, "ai-ml": 2 },
        capabilityWeights: { execution: 3, engineering: 2 },
      },
    ],
  },

  // Phase 2: Technical & Execution Capability (Q6-Q10)
  {
    id: 6,
    phase: "2. Technical & Execution Capability",
    prompt: "What is your current comfort level with writing code (JavaScript, Python, etc.)?",
    insight: "Directly calibrates your readiness for code-heavy vs creative/growth tracks.",
    options: [
      {
        id: "6a",
        label: "I can build full features with APIs, state, and databases",
        detail: "Ready for Full-Stack or Mobile",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3 },
        capabilityWeights: { engineering: 3, execution: 2 },
      },
      {
        id: "6b",
        label: "I know Python/scripting and want to build AI & automation workflows",
        detail: "Ready for AI & ML",
        domainWeights: { "ai-ml": 3, "fullstack-saas": 1 },
        capabilityWeights: { engineering: 3, analytical: 2 },
      },
      {
        id: "6c",
        label: "I know basic HTML/CSS or no-code tools, but prefer design/content",
        detail: "Design & visual-first",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 2 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "6d",
        label: "I prefer strategy, analytics, and ad platforms over writing code",
        detail: "Growth & marketing-first",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 1 },
        capabilityWeights: { growth: 3 },
      },
    ],
  },
  {
    id: 7,
    phase: "2. Technical & Execution Capability",
    prompt: "Which toolset sounds most natural for you to spend 4 hours a day inside?",
    insight: "Matches your daily stamina to the actual tools used on the job.",
    options: [
      {
        id: "7a",
        label: "VS Code, Terminal, Git, and APIs",
        detail: "Software engineering environment",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3, "ai-ml": 2 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "7b",
        label: "Python notebooks, LLM playgrounds, and vector databases",
        detail: "AI & automation environment",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "7c",
        label: "Figma, component libraries, and interactive prototypes",
        detail: "UI/UX design environment",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "7d",
        label: "Meta Ads Manager, Google Analytics, or AI video editors",
        detail: "Growth & media environment",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 3 },
        capabilityWeights: { growth: 2, creative: 2 },
      },
    ],
  },
  {
    id: 8,
    phase: "2. Technical & Execution Capability",
    prompt: "How do you feel about mobile-specific challenges (gestures, offline state, app stores)?",
    insight: "Distinguishes mobile app builders from web/AI/design specialists.",
    options: [
      {
        id: "8a",
        label: "Excited — I love building smooth, tactile mobile experiences",
        detail: "Strong Mobile App fit",
        domainWeights: { "mobile-apps": 3, "ui-ux-design": 1 },
        capabilityWeights: { engineering: 2, creative: 1 },
      },
      {
        id: "8b",
        label: "I prefer web dashboards, SaaS backends, and cloud APIs",
        detail: "Strong Full-Stack SaaS fit",
        domainWeights: { "fullstack-saas": 3 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "8c",
        label: "I care more about how the mobile screen looks than how it's coded",
        detail: "Mobile UI/UX focus",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "8d",
        label: "I'm more interested in mobile reels, short-form video, or mobile ads",
        detail: "Mobile media & growth focus",
        domainWeights: { "ai-video-reels": 3, "performance-marketing": 2 },
        capabilityWeights: { growth: 2, creative: 2 },
      },
    ],
  },
  {
    id: 9,
    phase: "2. Technical & Execution Capability",
    prompt: "When you watch a high-performing Instagram Reel or YouTube Short, what do you notice first?",
    insight: "Evaluates your creative storytelling and media production instincts.",
    options: [
      {
        id: "9a",
        label: "The 2-second hook, pacing, sound design, and visual transitions",
        detail: "Video production & storytelling eye",
        domainWeights: { "ai-video-reels": 3 },
        capabilityWeights: { creative: 3, growth: 1 },
      },
      {
        id: "9b",
        label: "The call-to-action, target audience, and why it converts",
        detail: "Performance marketing eye",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 1 },
        capabilityWeights: { growth: 3 },
      },
      {
        id: "9c",
        label: "The typography, color contrast, and layout polish",
        detail: "Visual design eye",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 1 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "9d",
        label: "How AI tools or automation could generate or scale that content",
        detail: "AI automation eye",
        domainWeights: { "ai-ml": 2, "ai-video-reels": 2 },
        capabilityWeights: { engineering: 2, analytical: 1 },
      },
    ],
  },
  {
    id: 10,
    phase: "2. Technical & Execution Capability",
    prompt: "If asked to automate a repetitive 3-hour daily task for a business, what would you do?",
    insight: "Measures automation mindset and systems thinking.",
    options: [
      {
        id: "10a",
        label: "Build an AI agent or Python + LLM workflow with webhooks",
        detail: "AI & Automation engineering",
        domainWeights: { "ai-ml": 3, "fullstack-saas": 2 },
        capabilityWeights: { engineering: 3, analytical: 2 },
      },
      {
        id: "10b",
        label: "Create a clean internal web dashboard with role-based actions",
        detail: "Full-Stack internal tooling",
        domainWeights: { "fullstack-saas": 3 },
        capabilityWeights: { engineering: 3, execution: 1 },
      },
      {
        id: "10c",
        label: "Set up automated ad rules, retargeting, and lead-nurture funnels",
        detail: "Marketing automation",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
      {
        id: "10d",
        label: "Build a reusable template system for designs or video batches",
        detail: "Creative systems",
        domainWeights: { "ui-ux-design": 2, "ai-video-reels": 3 },
        capabilityWeights: { creative: 2, execution: 2 },
      },
    ],
  },

  // Phase 3: Work Style & Ownership (Q11-Q15)
  {
    id: 11,
    phase: "3. Work Style & Ownership",
    prompt: "How do you balance shipping fast vs. making every detail pixel-perfect?",
    insight: "Shows your natural execution tempo.",
    options: [
      {
        id: "11a",
        label: "Ship a solid MVP fast, then iterate based on real user data",
        detail: "Agile product builder",
        domainWeights: { "fullstack-saas": 2, "mobile-apps": 2, "performance-marketing": 2 },
        capabilityWeights: { execution: 3, growth: 1 },
      },
      {
        id: "11b",
        label: "Polish the visual hierarchy and micro-interactions until it feels effortless",
        detail: "Craft-focused designer",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 2 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "11c",
        label: "Test accuracy and edge cases thoroughly before releasing",
        detail: "Reliability & AI accuracy focus",
        domainWeights: { "ai-ml": 3, "fullstack-saas": 2 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "11d",
        label: "Launch multiple variations quickly and let the metrics pick the winner",
        detail: "Experimentation-driven",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 2 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
    ],
  },
  {
    id: 12,
    phase: "3. Work Style & Ownership",
    prompt: "What kind of feedback helps you improve the fastest?",
    insight: "Reveals how you collaborate with mentors and clients.",
    options: [
      {
        id: "12a",
        label: "Code reviews on architecture, clean logic, and performance",
        detail: "Engineering mentorship",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3, "ai-ml": 2 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "12b",
        label: "Design critiques on spacing, contrast, and user flow",
        detail: "Design mentorship",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 2 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "12c",
        label: "Hard numbers: CTR, ROAS, retention, and conversion rate",
        detail: "Growth mentorship",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, analytical: 2 },
      },
      {
        id: "12d",
        label: "Evaluation benchmarks on model accuracy and latency",
        detail: "AI/ML mentorship",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { analytical: 3 },
      },
    ],
  },
  {
    id: 13,
    phase: "3. Work Style & Ownership",
    prompt: "When a deadline is tight (48 hours left), what role do you naturally take?",
    insight: "Identifies your crisis-mode superpower.",
    options: [
      {
        id: "13a",
        label: "Unblock the core technical bottleneck and get the build deployed",
        detail: "Technical closer",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3, "ai-ml": 2 },
        capabilityWeights: { execution: 3, engineering: 2 },
      },
      {
        id: "13b",
        label: "Finalize the UI polish or cut the launch video so it looks pro",
        detail: "Creative finisher",
        domainWeights: { "ui-ux-design": 2, "ai-video-reels": 3 },
        capabilityWeights: { creative: 3, execution: 2 },
      },
      {
        id: "13c",
        label: "Prep the launch campaign, tracking pixels, and landing copy",
        detail: "Launch & growth driver",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
      {
        id: "13d",
        label: "Coordinate tasks, test edge cases, and verify nothing breaks",
        detail: "Quality & systems owner",
        domainWeights: { "fullstack-saas": 2, "ai-ml": 2 },
        capabilityWeights: { analytical: 2, execution: 3 },
      },
    ],
  },
  {
    id: 14,
    phase: "3. Work Style & Ownership",
    prompt: "How do you feel about talking directly with users or clients to understand their needs?",
    insight: "Measures user empathy and client-facing readiness.",
    options: [
      {
        id: "14a",
        label: "I love it — user interviews help me design better products",
        detail: "UX research & product empathy",
        domainWeights: { "ui-ux-design": 3, "mobile-apps": 1 },
        capabilityWeights: { creative: 2, growth: 2 },
      },
      {
        id: "14b",
        label: "I enjoy pitching ideas and understanding what makes customers buy",
        detail: "Commercial & growth empathy",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 2 },
        capabilityWeights: { growth: 3 },
      },
      {
        id: "14c",
        label: "I prefer translating requirements into clean specs and building",
        detail: "Builder focus",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 2, "ai-ml": 2 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "14d",
        label: "I like demoing working AI prototypes and gathering feedback",
        detail: "Applied AI product focus",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { engineering: 2, execution: 2 },
      },
    ],
  },
  {
    id: 15,
    phase: "3. Work Style & Ownership",
    prompt: "Which statement best describes your ideal daily work rhythm?",
    insight: "Aligns your energy pattern with the right domain.",
    options: [
      {
        id: "15a",
        label: "Deep 3-hour coding blocks solving architectural problems",
        detail: "Deep engineering flow",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3, "ai-ml": 2 },
        capabilityWeights: { engineering: 3, analytical: 2 },
      },
      {
        id: "15b",
        label: "Sketching, prototyping, and refining visual systems",
        detail: "Creative design flow",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "15c",
        label: "Editing, scripting, and experimenting with AI media tools",
        detail: "Media production flow",
        domainWeights: { "ai-video-reels": 3 },
        capabilityWeights: { creative: 3, execution: 1 },
      },
      {
        id: "15d",
        label: "Monitoring live campaigns, tweaking budgets, and writing hooks",
        detail: "Fast-paced growth flow",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
    ],
  },

  // Phase 4: Real-World Scenario Decisions (Q16-Q20)
  {
    id: 16,
    phase: "4. Real-World Scenarios",
    prompt: "Scenario: A client's website gets 10,000 visitors/month but almost zero sign-ups. What do you check first?",
    insight: "Tests your diagnostic lens on a real business problem.",
    options: [
      {
        id: "16a",
        label: "Check ad targeting, audience intent, and landing page offer",
        detail: "Growth & funnel diagnosis",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, analytical: 2 },
      },
      {
        id: "16b",
        label: "Audit the UX flow, form friction, and mobile visual hierarchy",
        detail: "UX conversion diagnosis",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 2, analytical: 2 },
      },
      {
        id: "16c",
        label: "Check page load speed, console errors, and broken API calls",
        detail: "Engineering diagnosis",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 1 },
        capabilityWeights: { engineering: 3, analytical: 2 },
      },
      {
        id: "16d",
        label: "Add an AI chat assistant to qualify visitors and answer questions",
        detail: "AI automation solution",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { engineering: 2, growth: 1 },
      },
    ],
  },
  {
    id: 17,
    phase: "4. Real-World Scenarios",
    prompt: "Scenario: An app crashes for 10% of users right after login. What is your move?",
    insight: "Tests debugging discipline and user-impact prioritization.",
    options: [
      {
        id: "17a",
        label: "Reproduce it locally, inspect stack traces, and patch the state/API bug",
        detail: "Direct engineering fix",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3 },
        capabilityWeights: { engineering: 3, execution: 2 },
      },
      {
        id: "17b",
        label: "Analyze device/OS logs to find the exact pattern behind the 10%",
        detail: "Data & pattern isolation",
        domainWeights: { "ai-ml": 2, "mobile-apps": 2, "fullstack-saas": 2 },
        capabilityWeights: { analytical: 3 },
      },
      {
        id: "17c",
        label: "Design a graceful fallback screen so users aren't stuck",
        detail: "UX resilience",
        domainWeights: { "ui-ux-design": 3, "mobile-apps": 1 },
        capabilityWeights: { creative: 2, execution: 2 },
      },
      {
        id: "17d",
        label: "Pause paid ads driving traffic to login until the team fixes it",
        detail: "Protecting ad spend & ROI",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
    ],
  },
  {
    id: 18,
    phase: "4. Real-World Scenarios",
    prompt: "Scenario: A local brand in Surat wants 50,000 organic views in 14 days for a new product.",
    insight: "Tests creative viral thinking vs technical/growth execution.",
    options: [
      {
        id: "18a",
        label: "Script & produce 10 high-hook AI Reels with trending audio and pacing",
        detail: "AI Video & Reels execution",
        domainWeights: { "ai-video-reels": 3, "performance-marketing": 1 },
        capabilityWeights: { creative: 3, execution: 2 },
      },
      {
        id: "18b",
        label: "Combine Reels with boosted Meta/Instagram ads targeting Surat",
        detail: "Paid + organic growth",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 2 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
      {
        id: "18c",
        label: "Build an interactive mini web-app or quiz people want to share",
        detail: "Viral product engineering",
        domainWeights: { "fullstack-saas": 2, "ui-ux-design": 2 },
        capabilityWeights: { engineering: 2, creative: 2 },
      },
      {
        id: "18d",
        label: "Automate content research and caption/hashtag generation with AI",
        detail: "AI content pipeline",
        domainWeights: { "ai-ml": 3, "ai-video-reels": 1 },
        capabilityWeights: { analytical: 2, engineering: 2 },
      },
    ],
  },
  {
    id: 19,
    phase: "4. Real-World Scenarios",
    prompt: "Scenario: You are handed a 200-page PDF of company policies and told 'make this useful for employees.'",
    insight: "Identifies your natural solution architecture.",
    options: [
      {
        id: "19a",
        label: "Build a RAG AI chatbot that answers questions with exact page citations",
        detail: "AI & RAG specialist",
        domainWeights: { "ai-ml": 3, "fullstack-saas": 1 },
        capabilityWeights: { engineering: 3, analytical: 2 },
      },
      {
        id: "19b",
        label: "Build a searchable web portal with categories and bookmarks",
        detail: "Full-Stack web builder",
        domainWeights: { "fullstack-saas": 3 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "19c",
        label: "Redesign it into a clean, scannable visual handbook in Figma",
        detail: "Information & UI designer",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "19d",
        label: "Turn key policies into short, engaging 30-second explainer videos",
        detail: "Video storyteller",
        domainWeights: { "ai-video-reels": 3 },
        capabilityWeights: { creative: 3, execution: 1 },
      },
    ],
  },
  {
    id: 20,
    phase: "4. Real-World Scenarios",
    prompt: "Scenario: Your team's mobile app has great features, but users abandon it after Day 1.",
    insight: "Tests retention thinking across product, UX, engineering, and growth.",
    options: [
      {
        id: "20a",
        label: "Redesign the onboarding flow so users get value in under 60 seconds",
        detail: "UX onboarding optimization",
        domainWeights: { "ui-ux-design": 3, "mobile-apps": 2 },
        capabilityWeights: { creative: 3, growth: 1 },
      },
      {
        id: "20b",
        label: "Add smart push notifications and re-engagement campaigns",
        detail: "Retention marketing",
        domainWeights: { "performance-marketing": 3, "mobile-apps": 1 },
        capabilityWeights: { growth: 3 },
      },
      {
        id: "20c",
        label: "Fix app startup speed, offline caching, and janky animations",
        detail: "Mobile engineering polish",
        domainWeights: { "mobile-apps": 3 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "20d",
        label: "Use AI to personalize the home feed based on first-session behavior",
        detail: "AI personalization",
        domainWeights: { "ai-ml": 3, "mobile-apps": 1 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
    ],
  },

  // Phase 5: Career & Learning Trajectory (Q21-Q25)
  {
    id: 21,
    phase: "5. Career & Learning Trajectory",
    prompt: "At the end of your internship, what portfolio piece would make you proudest?",
    insight: "Anchors your motivation to a tangible deliverable.",
    options: [
      {
        id: "21a",
        label: "A live SaaS web app with auth, database, and paying users",
        detail: "Full-Stack SaaS deliverable",
        domainWeights: { "fullstack-saas": 3 },
        capabilityWeights: { engineering: 3, execution: 2 },
      },
      {
        id: "21b",
        label: "A production AI agent or RAG system solving a real workflow",
        detail: "AI/ML deliverable",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { engineering: 2, analytical: 3 },
      },
      {
        id: "21c",
        label: "A complete Figma design system + interactive mobile prototype",
        detail: "UI/UX deliverable",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "21d",
        label: "A case study showing 3x ROAS or 100k+ views on brand campaigns",
        detail: "Growth / Video deliverable",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 3 },
        capabilityWeights: { growth: 3, creative: 2 },
      },
    ],
  },
  {
    id: 22,
    phase: "5. Career & Learning Trajectory",
    prompt: "Which skill do you want to be known for 1 year from now?",
    insight: "Aligns long-term career identity.",
    options: [
      {
        id: "22a",
        label: "Shipping scalable full-stack web or mobile applications",
        detail: "Software & Mobile Engineer",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "22b",
        label: "Building applied AI systems, agents, and intelligent automations",
        detail: "AI Engineer",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "22c",
        label: "Designing products people love to look at and use",
        detail: "Product Designer",
        domainWeights: { "ui-ux-design": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "22d",
        label: "Scaling brands with high-converting ads and AI video content",
        detail: "Growth & Creative Strategist",
        domainWeights: { "performance-marketing": 3, "ai-video-reels": 2 },
        capabilityWeights: { growth: 3, creative: 1 },
      },
    ],
  },
  {
    id: 23,
    phase: "5. Career & Learning Trajectory",
    prompt: "How do you handle a task where you have to learn a tool from scratch in 2 days?",
    insight: "Confirms adaptability and grit.",
    options: [
      {
        id: "23a",
        label: "I thrive on it — I love diving into docs and shipping fast",
        detail: "High-autonomy builder",
        domainWeights: { "fullstack-saas": 2, "ai-ml": 2, "mobile-apps": 2 },
        capabilityWeights: { execution: 3, engineering: 1 },
      },
      {
        id: "23b",
        label: "I find the best templates/references and adapt them creatively",
        detail: "Resourceful creative",
        domainWeights: { "ui-ux-design": 2, "ai-video-reels": 3 },
        capabilityWeights: { creative: 2, execution: 2 },
      },
      {
        id: "23c",
        label: "I focus on the core 20% of features that drive 80% of results",
        detail: "Pragmatic strategist",
        domainWeights: { "performance-marketing": 3, "ai-ml": 1 },
        capabilityWeights: { growth: 2, analytical: 2, execution: 2 },
      },
      {
        id: "23d",
        label: "I pair with a mentor for 15 minutes to get the right mental model",
        detail: "Collaborative learner",
        domainWeights: { "mobile-apps": 2, "ui-ux-design": 2 },
        capabilityWeights: { execution: 2 },
      },
    ],
  },
  {
    id: 24,
    phase: "5. Career & Learning Trajectory",
    prompt: "What type of team environment brings out your best work?",
    insight: "Matches your collaboration style.",
    options: [
      {
        id: "24a",
        label: "Engineering squad shipping weekly releases via Git",
        detail: "Dev team",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3 },
        capabilityWeights: { engineering: 3, execution: 1 },
      },
      {
        id: "24b",
        label: "R&D lab experimenting with the latest AI models and agents",
        detail: "AI lab",
        domainWeights: { "ai-ml": 3 },
        capabilityWeights: { analytical: 3, engineering: 2 },
      },
      {
        id: "24c",
        label: "Creative studio crafting brand visuals, UI, and reels",
        detail: "Creative studio",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "24d",
        label: "Growth war-room optimizing live campaigns and funnels",
        detail: "Growth team",
        domainWeights: { "performance-marketing": 3 },
        capabilityWeights: { growth: 3, execution: 2 },
      },
    ],
  },
  {
    id: 25,
    phase: "5. Career & Learning Trajectory",
    prompt: "Final check: If you could start building something tomorrow morning, what would it be?",
    insight: "Captures your unfiltered gut preference.",
    options: [
      {
        id: "25a",
        label: "An AI agent that automates a real business workflow",
        detail: "AI & ML",
        domainWeights: { "ai-ml": 4 },
        capabilityWeights: { engineering: 2, analytical: 2 },
      },
      {
        id: "25b",
        label: "A full-stack SaaS web app or cross-platform mobile app",
        detail: "Full-Stack / Mobile",
        domainWeights: { "fullstack-saas": 3, "mobile-apps": 3 },
        capabilityWeights: { engineering: 3 },
      },
      {
        id: "25c",
        label: "A sleek app interface or a viral AI-powered video campaign",
        detail: "Design / AI Video",
        domainWeights: { "ui-ux-design": 3, "ai-video-reels": 3 },
        capabilityWeights: { creative: 3 },
      },
      {
        id: "25d",
        label: "A high-converting ad funnel that brings real customers",
        detail: "Performance Marketing",
        domainWeights: { "performance-marketing": 4 },
        capabilityWeights: { growth: 3 },
      },
    ],
  },
];

interface InternshipRoadmapQuizProps {
  domains: DomainSummary[];
  onApplyDomain: (domainId: DomainId) => void;
  onViewDomain: (domainId: DomainId) => void;
}

export function InternshipRoadmapQuiz({
  domains,
  onApplyDomain,
  onViewDomain,
}: InternshipRoadmapQuizProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [specifiedPath, setSpecifiedPath] = useState<SpecifiedPathId>("undecided");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const totalQuestions = QUESTIONS.length;
  const currentQuestion = QUESTIONS[currentIdx] ?? QUESTIONS[0]!;
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const analysis = useMemo(() => {
    const domainScores: Record<QuizDomainId, number> = {
      "ai-ml": 0,
      "genai-llm": 0,
      fullstack: 0,
      "backend-nodejs": 0,
      "frontend-reactjs": 0,
      "mern-stack": 0,
    };

    const capabilityScores: Record<CapabilityKey, number> = {
      analytical: 0,
      engineering: 0,
      creative: 0,
      growth: 0,
      execution: 0,
    };

    // Subtle baseline boost from the student's chosen specified path
    const pathConfig = SPECIFIED_PATHS.find((p) => p.id === specifiedPath);
    if (pathConfig) {
      for (const dId of pathConfig.boostDomains) {
        domainScores[dId] += 4;
      }
    }

    const legacyToQuizMap: Record<DomainId, QuizDomainId[]> = {
      "ai-ml": ["ai-ml", "genai-llm"],
      "fullstack-saas": ["fullstack", "backend-nodejs", "mern-stack"],
      "ui-ux-design": ["frontend-reactjs"],
      "mobile-apps": ["frontend-reactjs", "fullstack"],
      "ai-video-reels": ["genai-llm"],
      "performance-marketing": ["fullstack"],
    };

    for (const q of QUESTIONS) {
      const selectedOptionId = answers[q.id];
      if (!selectedOptionId) continue;
      const opt = q.options.find((o) => o.id === selectedOptionId);
      if (!opt) continue;

      for (const [dKey, weight] of Object.entries(opt.domainWeights)) {
        const targets = legacyToQuizMap[dKey as DomainId] ?? [];
        for (const target of targets) {
          domainScores[target] += weight ?? 0;
        }
      }
      for (const [cKey, weight] of Object.entries(opt.capabilityWeights)) {
        capabilityScores[cKey as CapabilityKey] += weight ?? 0;
      }
    }

    const maxDomainScore = Math.max(...Object.values(domainScores), 1);
    const rankedDomains = QUIZ_DOMAINS.map((d) => {
      const raw = domainScores[d.id] ?? 0;
      const matchPercent = Math.min(
        98,
        Math.max(52, Math.round((raw / maxDomainScore) * 92 + 6))
      );
      return { domain: d, raw, matchPercent };
    }).sort((a, b) => b.raw - a.raw);

    const maxCapScore = Math.max(...Object.values(capabilityScores), 1);
    const capabilities = (Object.keys(CAPABILITY_LABELS) as CapabilityKey[])
      .map((key) => {
        const raw = capabilityScores[key];
        const percent = Math.min(
          100,
          Math.max(25, Math.round((raw / maxCapScore) * 95))
        );
        return {
          key,
          ...CAPABILITY_LABELS[key],
          raw,
          percent,
        };
      })
      .sort((a, b) => b.raw - a.raw);

    return {
      topThree: rankedDomains.slice(0, 3),
      capabilities,
    };
  }, [answers, domains, specifiedPath]);

  function handleSelectOption(optionId: string) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  }

  function handleNext() {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setShowResults(true);
    }
  }

  function handlePrev() {
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
    }
  }

  function handleReset() {
    setAnswers({});
    setCurrentIdx(0);
    setShowResults(false);
  }

  const selectedOptionId = answers[currentQuestion.id];

  return (
    <>
      {/* Compact Launcher Card */}
      <section
        id="track-matcher"
        className="border-b border-border/60 bg-muted/30 py-10"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsOpen(true);
              }
            }}
            className="group cursor-pointer rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:border-primary/50 hover:shadow-md sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  25-Question Internship Roadmap &amp; Capability Analyzer
                </div>
                <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  Not sure which domain suits you most? Find your Top 1, 2 &amp; 3
                </h2>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  Choose your starting path, answer 25 diagnostic questions, and get a
                  personalized capability profile plus your Top 3 recommended domains.
                </p>
              </div>
              <Button
                type="button"
                size="lg"
                className="shrink-0 rounded-full px-6"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(true);
                }}
              >
                {answeredCount > 0 && !showResults
                  ? `Resume (${answeredCount}/25)`
                  : showResults
                    ? "View Top 3 Results"
                    : "Start 25-Question Quiz"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close assessment"
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              {/* Header & Specified Path Selector */}
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    25-Question Internship Roadmap &amp; Capability Analyzer
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-foreground">
                    Discover What You&apos;re Capable Of &amp; Your Top 3 Domains
                  </h2>
                </div>
                {answeredCount > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-fit rounded-full"
                    onClick={handleReset}
                  >
                    <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                    Reset Assessment
                  </Button>
                )}
              </div>

        {/* Step 1: Specified Path Selector */}
        <div className="mb-6 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Step 1: Choose Your Specified Path (Optional Focus)
            </span>
            <span className="text-xs font-medium text-primary">
              {SPECIFIED_PATHS.find((p) => p.id === specifiedPath)?.title}
            </span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {SPECIFIED_PATHS.map((path) => {
              const active = specifiedPath === path.id;
              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => setSpecifiedPath(path.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-primary bg-primary/10 shadow-xs"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <div className="text-xs font-semibold text-foreground">
                    {path.title}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-muted-foreground">
                    {path.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: 25-Question Assessment OR Results */}
        {!showResults ? (
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {/* Progress & Phase Bar */}
            <div className="mb-6 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <Compass className="h-3.5 w-3.5" />
                  {currentQuestion.phase}
                </span>
                <span className="font-medium text-muted-foreground">
                  Question {currentIdx + 1} of {totalQuestions} • {answeredCount} answered (
                  {progressPercent}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${Math.max(4, ((currentIdx + 1) / totalQuestions) * 100)}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                {currentQuestion.prompt}
              </h3>
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">What this measures:</span>{" "}
                {currentQuestion.insight}
              </p>
            </div>

            {/* Options */}
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:auto-rows-fr">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOptionId === opt.id;
                const letter = ["A", "B", "C", "D"][idx] ?? String(idx + 1);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    title={opt.detail}
                    className={`flex h-full min-h-[76px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-primary bg-primary/10 ring-1 ring-primary"
                        : "border-border bg-background hover:border-primary/40 hover:bg-muted/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {opt.label}
                      </span>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={handlePrev}
                disabled={currentIdx === 0}
              >
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                Previous
              </Button>

              <div className="flex items-center gap-2">
                {answeredCount === totalQuestions && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="rounded-full"
                    onClick={() => setShowResults(true)}
                  >
                    View Top 3 Results
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  className="rounded-full px-5"
                  onClick={handleNext}
                  disabled={!selectedOptionId}
                >
                  {currentIdx === totalQuestions - 1
                    ? "Analyze My Top 3 Domains"
                    : "Next Question"}
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Results View: Top 1, 2, 3 Domains + Capability Profile + Roadmap */
          <div className="space-y-6">
            {/* Top 1, 2, 3 Domain Cards */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Award className="h-4 w-4" />
                    Your Personalized Top 3 Internship Domains
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                    Based on all 25 responses, here is where you will thrive most
                  </h3>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => setShowResults(false)}
                >
                  Review Answers
                </Button>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {analysis.topThree.map((item, idx) => {
                  const rankLabels = ["#1 Best Fit", "#2 Strong Fit", "#3 Great Alternative"];
                  const isTop = idx === 0;
                  return (
                    <div
                      key={item.domain.id}
                      className={`flex flex-col justify-between rounded-2xl border p-5 ${
                        isTop
                          ? "border-primary bg-primary/5 ring-1 ring-primary/40"
                          : "border-border bg-background"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              isTop
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-foreground"
                            }`}
                          >
                            {rankLabels[idx]}
                          </span>
                          <span className="text-sm font-bold text-primary">
                            {item.matchPercent}% Match
                          </span>
                        </div>

                        <h4 className="mt-3 font-display text-lg font-bold text-foreground">
                          {item.domain.title}
                        </h4>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.domain.tagline}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.domain.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                        <Button
                          type="button"
                          size="sm"
                          className="flex-1 rounded-full"
                          onClick={() => {
                            setIsOpen(false);
                            onApplyDomain(item.domain.id as unknown as DomainId);
                          }}
                        >
                          Apply #{idx + 1}
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="rounded-full"
                          onClick={() => {
                            setIsOpen(false);
                            onViewDomain(item.domain.id as unknown as DomainId);
                          }}
                        >
                          Syllabus
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Capability Breakdown + #1 Domain Roadmap */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <TrendingUp className="h-4 w-4" />
                  What You Are Capable Of
                </div>
                <h4 className="mt-1 font-display text-xl font-bold text-foreground">
                  Your 5-Dimension Capability Profile
                </h4>
                <div className="mt-5 space-y-4">
                  {analysis.capabilities.map((cap) => (
                    <div key={cap.key}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground">{cap.label}</span>
                        <span className="font-bold text-primary">{cap.percent}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-500"
                          style={{ width: `${cap.percent}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {analysis.topThree[0] && (
                <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Target className="h-4 w-4" />
                    Your #1 Recommended Roadmap
                  </div>
                  <h4 className="mt-1 font-display text-xl font-bold text-foreground">
                    {analysis.topThree[0].domain.title}
                  </h4>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Final Deliverable:</span>{" "}
                    {analysis.topThree[0].domain.deliverable}
                  </p>

                  <div className="mt-5 space-y-3">
                    {analysis.topThree[0].domain.roadmap.map((step) => (
                      <div
                        key={step.phase}
                        className="rounded-2xl border border-border bg-background p-4"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                          {step.phase}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-foreground">
                          {step.title}
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{step.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

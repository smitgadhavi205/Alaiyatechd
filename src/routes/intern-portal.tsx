import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Lock,
  LogOut,
  Play,
  Radio,
  RefreshCw,
  Search,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  GITHUB_PROJECT_CATEGORIES,
  TOP_100_GITHUB_PROJECTS,
  type GitHubProject,
} from "@/lib/top-github-projects";
import { IT_ROLES_ROADMAPS } from "@/lib/it-roles-roadmap";

export const Route = createFileRoute("/intern-portal")({
  head: () => ({
    meta: [
      { title: "Intern Login Portal — Alaiya Technologies" },
      {
        name: "description",
        content:
          "Sign in to the Alaiya Technologies Intern Portal to access notes, recorded lectures, and live sessions.",
      },
    ],
  }),
  component: InternPortalPage,
});

interface NoteItem {
  id: string;
  title: string;
  module: string;
  updatedAt: string;
  summary: string;
  content: string;
}

interface RecordedLecture {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  date: string;
  module: string;
  videoEmbedUrl: string;
}

interface LiveChannel {
  id: string;
  name: string;
  topic: string;
  channelId: string;
  status: "Live Stream" | "Checking";
}

const MONITORED_LIVE_CHANNELS: LiveChannel[] = [
  {
    id: "ch-1",
    name: "freeCodeCamp.org",
    topic: "Full-Stack Web Development & AI Engineering",
    channelId: "UC8butISFwT-Wl7EV0hUK0BQ",
    status: "Live Stream",
  },
  {
    id: "ch-2",
    name: "MIT OpenCourseWare",
    topic: "Computer Science, Deep Learning & Algorithms",
    channelId: "UCEBb1b_L6zDS3xTUrIALZOw",
    status: "Live Stream",
  },
  {
    id: "ch-3",
    name: "CS50",
    topic: "Harvard CS50 & Software Engineering",
    channelId: "UCcabW7890RKJzL968QWEykA",
    status: "Live Stream",
  },
  {
    id: "ch-4",
    name: "Traversy Media",
    topic: "Modern JavaScript, TypeScript & Backend APIs",
    channelId: "UC29ju8bIPH5as8OGnQzwJyA",
    status: "Live Stream",
  },
  {
    id: "ch-5",
    name: "Fireship",
    topic: "Modern Web Tech & Developer News",
    channelId: "UCsBjURrPoezykLs9EqgamOA",
    status: "Live Stream",
  },
  {
    id: "ch-6",
    name: "Stanford Online",
    topic: "AI, Machine Learning & Systems",
    channelId: "UCBa5G_ESCn8Yd4vw5U-gIcg",
    status: "Live Stream",
  },
  {
    id: "ch-7",
    name: "Google for Developers",
    topic: "Cloud, Web, Android & Gemini AI",
    channelId: "UC_x5XG1OV2P6uZZ5FSM9Ttw",
    status: "Live Stream",
  },
  {
    id: "ch-8",
    name: "TechWorld with Nana",
    topic: "DevOps, Docker, Kubernetes & CI/CD",
    channelId: "UCdngmbVKX1Tgre699-XLlUA",
    status: "Live Stream",
  },
  {
    id: "ch-9",
    name: "The Net Ninja",
    topic: "React, TypeScript & Full-Stack Tutorials",
    channelId: "UCW5YeuERMmlnqo4oq8vwUpg",
    status: "Live Stream",
  },
  {
    id: "ch-10",
    name: "Web Dev Simplified",
    topic: "Frontend Architecture & Clean Code",
    channelId: "UCFbNIlppjAuEX4znoulh0Cw",
    status: "Live Stream",
  },
];

interface StudyMaterial {
  id: string;
  title: string;
  category: "Full-Stack" | "GenAI & RAG" | "Roadmaps" | "Algorithms & CS";
  format: "PDF" | "Video" | "Repo";
  source: string;
  description: string;
  url: string;
}

const DEMO_INTERN = {
  name: "Abhi",
  email: "abhi@abhi.com",
  password: "abhi1234",
  enrollmentId: "ALAIYA-2027-0142",
  domain: "Full Stack & AI Engineering",
  batch: "Winter 2027",
};

const INTERN_NOTES: NoteItem[] = [
  {
    id: "note-1",
    title: "React, TypeScript & TanStack Router Architecture",
    module: "Module 1 • Frontend Foundations",
    updatedAt: "Updated 2 days ago",
    summary: "Component patterns, type-safe routing, and state management best practices.",
    content:
      "Key takeaways: Keep route loaders lean, colocate feature components, validate form payloads with TypeScript types, and prefer derived state over redundant useEffect hooks.",
  },
  {
    id: "note-2",
    title: "Building Production RAG & LLM Workflows",
    module: "Module 2 • Generative AI",
    updatedAt: "Updated 5 days ago",
    summary: "Chunking strategies, embedding models, vector search, and prompt guardrails.",
    content:
      "Key takeaways: Use 400-600 token chunks with 15% overlap, attach source metadata for citations, and evaluate retrieval precision before tuning generation prompts.",
  },
  {
    id: "note-3",
    title: "Git Workflow, PR Reviews & CI/CD Deployment",
    module: "Module 3 • Engineering Ops",
    updatedAt: "Updated 1 week ago",
    summary: "Branch naming, atomic commits, environment variables, and production checks.",
    content:
      "Key takeaways: Create feature branches from main, run typecheck and build before opening a PR, and never commit .env secrets.",
  },
  {
    id: "note-4",
    title: "TypeScript & Modern JavaScript Essentials",
    module: "Module 4 • Core Language",
    updatedAt: "Updated 3 days ago",
    summary: "Strict typing, discriminated unions, async/await patterns, and utility types.",
    content:
      "Key takeaways: Prefer discriminated unions for UI state (loading | error | success), use `unknown` over `any` at API boundaries, and leverage `Partial`, `Pick`, and `Omit` to keep DTO types DRY.",
  },
  {
    id: "note-5",
    title: "AI System Design: Hybrid Search, Reranking & Evaluation",
    module: "Module 5 • Applied AI",
    updatedAt: "Updated 4 days ago",
    summary: "Moving from naive vector search to production-grade retrieval pipelines.",
    content:
      "Key takeaways: Combine dense embeddings with BM25 keyword search using Reciprocal Rank Fusion (RRF), apply a cross-encoder reranker on top-k results, and track faithfulness + context recall.",
  },
  {
    id: "note-6",
    title: "Data Structures, Algorithms & Interview Prep",
    module: "Module 6 • Problem Solving",
    updatedAt: "Updated 1 week ago",
    summary: "Time/space complexity, trees, graphs, dynamic programming, and sliding window.",
    content:
      "Key takeaways: Identify the pattern first (two pointers, sliding window, BFS/DFS, or memoization), state brute-force complexity before optimizing, and test edge cases (empty, single-element, cycles).",
  },
];

const OPEN_SOURCE_STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: "study-0",
    title: "Git Cheat Sheet (Downloaded PDF)",
    category: "Full-Stack",
    format: "PDF",
    source: "GitHub Education (Local PDF)",
    description:
      "Official GitHub Education Git cheat sheet PDF hosted locally in your portal for instant offline reading and download.",
    url: "/study-materials/git-cheat-sheet.pdf",
  },
  {
    id: "study-1",
    title: "Developer Roadmap (roadmap.sh)",
    category: "Roadmaps",
    format: "Repo",
    source: "kamranahmedse/developer-roadmap",
    description:
      "Community-driven interactive roadmaps, guides, and learning paths for Frontend, Backend, Full-Stack, and AI Engineering.",
    url: "https://github.com/kamranahmedse/developer-roadmap",
  },
  {
    id: "study-2",
    title: "Free Programming Books (PDF & Online)",
    category: "Full-Stack",
    format: "PDF",
    source: "EbookFoundation/free-programming-books",
    description:
      "The largest curated open-source index of free programming PDFs and books across Web Dev, TypeScript, Databases, and AI.",
    url: "https://github.com/EbookFoundation/free-programming-books",
  },
  {
    id: "study-3",
    title: "CS Textbooks & System Design PDFs",
    category: "Algorithms & CS",
    format: "PDF",
    source: "afondiel/cs-books",
    description:
      "Categorized open-source collection of Computer Science PDFs covering OS, Computer Architecture, Networking, and Algorithms.",
    url: "https://github.com/afondiel/cs-books",
  },
  {
    id: "study-4",
    title: "OSSU Computer Science Curriculum",
    category: "Algorithms & CS",
    format: "PDF",
    source: "ossu/computer-science",
    description:
      "Complete self-taught CS degree using free open textbooks, PDFs, and lectures from MIT, Harvard, and Princeton.",
    url: "https://github.com/ossu/computer-science",
  },
  {
    id: "study-5",
    title: "MIT Introduction to Deep Learning (Video)",
    category: "GenAI & RAG",
    format: "Video",
    source: "MIT OpenCourseWare",
    description:
      "Official open-source MIT video lectures covering neural networks, transformers, and generative AI architectures.",
    url: "https://www.youtube.com/@MITOCW",
  },
  {
    id: "study-6",
    title: "CS50 AI & Full-Stack Video Courses",
    category: "Full-Stack",
    format: "Video",
    source: "freeCodeCamp",
    description:
      "Full-length open-source video courses on CS50 Artificial Intelligence with Python, React, Node.js, and MERN AI chatbots.",
    url: "https://www.youtube.com/@freecodecamp",
  },
  {
    id: "study-7",
    title: "Full Stack Deep Learning (FSDL)",
    category: "GenAI & RAG",
    format: "Video",
    source: "Full Stack Deep Learning",
    description:
      "Open-source video lectures and labs on LLMOps, RAG evaluation, data pipelines, and production AI deployment.",
    url: "https://fullstackdeeplearning.com/",
  },
  {
    id: "study-8",
    title: "Awesome Generative AI Guide",
    category: "GenAI & RAG",
    format: "Repo",
    source: "aishwaryanr/awesome-generative-ai-guide",
    description:
      "Structured LLM & RAG learning tracks including the 3-Day RAG Roadmap, Agentic RAG 101, and evaluation benchmarks.",
    url: "https://github.com/aishwaryanr/awesome-generative-ai-guide",
  },
  {
    id: "study-9",
    title: "AI System Design Guide",
    category: "GenAI & RAG",
    format: "Repo",
    source: "ombharatiya/ai-system-design-guide",
    description:
      "Enterprise-focused guide on retrieval systems, chunking strategies, hybrid search (RRF), reranking, and GraphRAG.",
    url: "https://github.com/ombharatiya/ai-system-design-guide",
  },
  {
    id: "study-10",
    title: "JavaScript Algorithms & Data Structures",
    category: "Algorithms & CS",
    format: "Repo",
    source: "trekhleb/javascript-algorithms",
    description:
      "JavaScript implementations and explanations of classic algorithms and data structures for technical interviews.",
    url: "https://github.com/trekhleb/javascript-algorithms",
  },
];

const RECORDED_LECTURES: RecordedLecture[] = [
  {
    id: "rec-1",
    title: "Full-Stack Project Setup & Database Schema Design",
    instructor: "Rohan Patel",
    duration: "54 mins",
    date: "Dec 28, 2026",
    module: "Week 1",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/nu_pCVPKzTk?rel=0&modestbranding=1&iv_load_policy=3",
  },
  {
    id: "rec-2",
    title: "REST APIs, Authentication & Role-Based Access",
    instructor: "Priya Desai",
    duration: "1 hr 12 mins",
    date: "Dec 30, 2026",
    module: "Week 2",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/Oe421EPjeBE?rel=0&modestbranding=1&iv_load_policy=3",
  },
  {
    id: "rec-3",
    title: "MIT Introduction to Deep Learning & AI Agents",
    instructor: "Rohan Patel",
    duration: "48 mins",
    date: "Jan 01, 2027",
    module: "Week 3",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/8hly31xKli0?rel=0&modestbranding=1&iv_load_policy=3",
  },
  {
    id: "rec-4",
    title: "TypeScript & Strict Type-Safe Frontend Engineering",
    instructor: "Priya Desai",
    duration: "1 hr 25 mins",
    date: "Jan 03, 2027",
    module: "Week 4",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/30LWjhZzg50?rel=0&modestbranding=1&iv_load_policy=3",
  },
  {
    id: "rec-5",
    title: "PostgreSQL, Indexing & Relational Database Design",
    instructor: "Rohan Patel",
    duration: "1 hr 05 mins",
    date: "Jan 05, 2027",
    module: "Week 5",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/qw--VYLpxG4?rel=0&modestbranding=1&iv_load_policy=3",
  },
  {
    id: "rec-6",
    title: "System Design, Caching & Scalable APIs",
    instructor: "Priya Desai",
    duration: "58 mins",
    date: "Jan 07, 2027",
    module: "Week 6",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/F2FmTdLtb_4?rel=0&modestbranding=1&iv_load_policy=3",
  },
];

const LIVE_LECTURES: LiveLecture[] = [
  {
    id: "live-1",
    title: "Live Code Review & Sprint 2 Architecture Q&A",
    instructor: "Rohan Patel",
    schedule: "Today • 4:30 PM IST",
    status: "Live Now",
    meetingCode: "alaiya-sprint-2-live",
  },
  {
    id: "live-2",
    title: "Deploying Full-Stack Apps & Performance Profiling",
    instructor: "Priya Desai",
    schedule: "Tomorrow • 5:00 PM IST",
    status: "Upcoming",
    meetingCode: "alaiya-deploy-session",
  },
];

function InternPortalPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<"notes" | "study" | "recorded" | "live" | "career" | "projects" | "roles">("notes");
  const [selectedRoleId, setSelectedRoleId] = useState<string>(IT_ROLES_ROADMAPS[0]?.id ?? "frontend");
  const [selectedProjectCategory, setSelectedProjectCategory] = useState<
    "All" | GitHubProject["category"]
  >("All");
  const [projectSearchQuery, setProjectSearchQuery] = useState<string>("");
  const [selectedNoteId, setSelectedNoteId] = useState<string>("note-1");
  const [activeRecordingId, setActiveRecordingId] = useState<string | null>(null);
  const [activeCareerVideoId, setActiveCareerVideoId] = useState<string | null>(null);
  const [liveChannels, setLiveChannels] = useState<LiveChannel[]>(MONITORED_LIVE_CHANNELS);
  const [isFetchingLive, setIsFetchingLive] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>("Just now");

  const detectLiveChannels = async () => {
    setIsFetchingLive(true);
    try {
      const detected = await Promise.all(
        MONITORED_LIVE_CHANNELS.map(async (ch) => {
          try {
            await fetch(
              `https://www.youtube-nocookie.com/embed/live_stream?channel=${ch.channelId}`,
              { mode: "no-cors", cache: "no-store" },
            );
            return { ...ch, status: "Live Stream" as const };
          } catch {
            return ch;
          }
        }),
      );
      setLiveChannels(detected.slice(0, 3));
      setLastSyncedAt(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      );
    } finally {
      setIsFetchingLive(false);
    }
  };

  useEffect(() => {
    void detectLiveChannels();
    const interval = setInterval(() => {
      void detectLiveChannels();
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail === DEMO_INTERN.email && password === DEMO_INTERN.password) {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid email or password. Use demo credentials: abhi@abhi.com / abhi1234");
    }
  }

  function fillDemoCredentials() {
    setEmail(DEMO_INTERN.email);
    setPassword(DEMO_INTERN.password);
    setLoginError("");
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setActiveRecordingId(null);
    setJoinedLiveId(null);
  }

  const selectedNote = INTERN_NOTES.find((n) => n.id === selectedNoteId) ?? INTERN_NOTES[0];

  return (
    <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/internships"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Internships
        </Link>

        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {!isLoggedIn ? (
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-5">
                <div>
                  <h1 className="font-display text-2xl font-bold text-foreground">
                    Intern Login Panel
                  </h1>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Sign in to access notes, recorded lectures, and live classes.
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Lock className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-foreground">Demo Intern Account</p>
                    <p className="mt-1 text-muted-foreground">
                      Name: <span className="font-medium text-foreground">Abhi</span> • Email:{" "}
                      <span className="font-medium text-foreground">abhi@abhi.com</span> • Pass:{" "}
                      <span className="font-medium text-foreground">abhi1234</span>
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs"
                    onClick={fillDemoCredentials}
                  >
                    Fill Demo Login
                  </Button>
                </div>
              </div>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground">
                    Intern Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="abhi@abhi.com"
                    className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition focus:border-primary"
                  />
                </div>

                {loginError && (
                  <p className="text-xs font-medium text-destructive">{loginError}</p>
                )}

                <Button type="submit" className="w-full rounded-full">
                  Sign In to Intern Portal
                </Button>
              </form>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Logged In
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {DEMO_INTERN.enrollmentId}
                    </span>
                  </div>
                  <h1 className="mt-1.5 font-display text-2xl font-bold text-foreground">
                    Welcome back, {DEMO_INTERN.name}
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    {DEMO_INTERN.domain} • {DEMO_INTERN.batch}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-1.5 h-3.5 w-3.5" />
                  Log out
                </Button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("notes")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "notes"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Notes ({INTERN_NOTES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("study")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "study"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  Study Materials ({OPEN_SOURCE_STUDY_MATERIALS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("recorded")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "recorded"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Video className="h-3.5 w-3.5" />
                  Recorded Lectures ({RECORDED_LECTURES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("live")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "live"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Radio className="h-3.5 w-3.5" />
                  Live Channels ({liveChannels.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("career")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "career"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  Career & Job Ready
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("projects")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "projects"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Top 100 GitHub
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("roles")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === "roles"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  IT Roles & Roadmaps ({IT_ROLES_ROADMAPS.length})
                </button>
              </div>

              <div className="mt-6">
                {activeTab === "notes" && (
                  <div className="space-y-4">
                    <div className="grid gap-3">
                      {INTERN_NOTES.map((note) => {
                        const isSelected = note.id === selectedNote?.id;
                        return (
                          <button
                            key={note.id}
                            type="button"
                            onClick={() => setSelectedNoteId(note.id)}
                            className={`w-full rounded-2xl border p-4 text-left transition ${
                              isSelected
                                ? "border-primary bg-primary/5"
                                : "border-border bg-background hover:border-primary/40"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                                  {note.module}
                                </p>
                                <h2 className="mt-1 text-sm font-bold text-foreground">
                                  {note.title}
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                  {note.summary}
                                </p>
                              </div>
                              <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {selectedNote && (
                      <div className="rounded-2xl border border-border bg-muted/40 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-foreground">
                            Quick Preview: {selectedNote.title}
                          </p>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                            <Download className="h-3 w-3" />
                            {selectedNote.updatedAt}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {selectedNote.content}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "study" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border bg-muted/30 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Architecture Diagrams
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Visual reference for Full-Stack request flow and Production RAG pipelines.
                      </p>

                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-border bg-background p-3">
                          <p className="mb-2 text-[11px] font-semibold text-foreground">
                            1. Full-Stack Request Flow
                          </p>
                          <svg
                            viewBox="0 0 360 88"
                            className="w-full h-auto"
                            role="img"
                            aria-label="Full-Stack Request Flow Diagram"
                          >
                            <rect x="4" y="20" width="72" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="40" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">React UI</text>
                            <text x="40" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Client</text>

                            <path d="M78 42 L98 42" className="stroke-primary" strokeWidth="1.5" markerEnd="url(#arrow)" />

                            <rect x="100" y="20" width="76" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="138" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">TanStack</text>
                            <text x="138" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Router/API</text>

                            <path d="M178 42 L198 42" className="stroke-primary" strokeWidth="1.5" />

                            <rect x="200" y="20" width="72" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="236" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">Server Fn</text>
                            <text x="236" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Validation</text>

                            <path d="M274 42 L292 42" className="stroke-primary" strokeWidth="1.5" />

                            <rect x="294" y="20" width="62" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="325" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">Postgres</text>
                            <text x="325" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Supabase</text>
                          </svg>
                        </div>

                        <div className="rounded-xl border border-border bg-background p-3">
                          <p className="mb-2 text-[11px] font-semibold text-foreground">
                            2. Production RAG Pipeline
                          </p>
                          <svg
                            viewBox="0 0 360 88"
                            className="w-full h-auto"
                            role="img"
                            aria-label="Production RAG Pipeline Diagram"
                          >
                            <rect x="4" y="20" width="72" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="40" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">Docs</text>
                            <text x="40" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Chunking</text>

                            <path d="M78 42 L98 42" className="stroke-primary" strokeWidth="1.5" />

                            <rect x="100" y="20" width="76" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="138" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">Embeddings</text>
                            <text x="138" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Vector DB</text>

                            <path d="M178 42 L198 42" className="stroke-primary" strokeWidth="1.5" />

                            <rect x="200" y="20" width="72" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="236" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">Hybrid RRF</text>
                            <text x="236" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">+ Reranker</text>

                            <path d="M274 42 L292 42" className="stroke-primary" strokeWidth="1.5" />

                            <rect x="294" y="20" width="62" height="44" rx="8" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
                            <text x="325" y="40" textAnchor="middle" className="fill-foreground text-[9px] font-semibold">LLM</text>
                            <text x="325" y="52" textAnchor="middle" className="fill-muted-foreground text-[8px]">Grounded</text>
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {OPEN_SOURCE_STUDY_MATERIALS.map((item) => (
                        <a
                          key={item.id}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-2xl border border-border bg-background p-4 transition hover:border-primary/50 hover:bg-primary/5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                                  {item.category}
                                </span>
                                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                  {item.format}
                                </span>
                                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                  {item.source}
                                </span>
                              </div>
                              <h2 className="mt-1 text-sm font-bold text-foreground">
                                {item.title}
                              </h2>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {item.description}
                              </p>
                            </div>
                            <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "recorded" && (
                  <div className="space-y-3">
                    {RECORDED_LECTURES.map((rec) => {
                      const isPlaying = activeRecordingId === rec.id;
                      return (
                        <div
                          key={rec.id}
                          className="rounded-2xl border border-border bg-background p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                                {rec.module} • {rec.date}
                              </span>
                              <h2 className="mt-0.5 text-sm font-bold text-foreground">
                                {rec.title}
                              </h2>
                              <p className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                                <span>Mentor: {rec.instructor}</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {rec.duration}
                                </span>
                              </p>
                            </div>
                            <Button
                              type="button"
                              size="sm"
                              variant={isPlaying ? "secondary" : "default"}
                              className="rounded-full"
                              onClick={() =>
                                setActiveRecordingId(isPlaying ? null : rec.id)
                              }
                            >
                              <Play className="mr-1.5 h-3.5 w-3.5" />
                              {isPlaying ? "Close Player" : "Watch"}
                            </Button>
                          </div>

                          {isPlaying && (
                            <div className="mt-4 space-y-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
                              <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
                                <iframe
                                  src={rec.videoEmbedUrl}
                                  title={rec.title}
                                  className="h-full w-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                              <p className="text-xs text-muted-foreground">
                                Now playing: <strong className="text-foreground">{rec.title}</strong> ({rec.duration})
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === "projects" && (
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="search"
                        value={projectSearchQuery}
                        onChange={(e) => setProjectSearchQuery(e.target.value)}
                        placeholder="Search repositories by name, topic, or category (e.g. react, rag, docker)..."
                        className="w-full rounded-full border border-border bg-background py-2 pl-10 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectCategory("All")}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          selectedProjectCategory === "All"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        All ({TOP_100_GITHUB_PROJECTS.length})
                      </button>
                      {GITHUB_PROJECT_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedProjectCategory(cat)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                            selectedProjectCategory === cat
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {TOP_100_GITHUB_PROJECTS.filter((p) => {
                        const matchesCategory =
                          selectedProjectCategory === "All" ||
                          p.category === selectedProjectCategory;
                        const q = projectSearchQuery.trim().toLowerCase();
                        const matchesQuery =
                          !q ||
                          p.name.toLowerCase().includes(q) ||
                          p.description.toLowerCase().includes(q) ||
                          p.category.toLowerCase().includes(q);
                        return matchesCategory && matchesQuery;
                      }).map((project) => (
                        <a
                          key={project.name}
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-2 rounded-2xl border border-border bg-background p-3.5 transition hover:border-primary/50 hover:bg-primary/5"
                        >
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                              {project.category}
                            </span>
                            <h3 className="mt-0.5 text-xs font-bold text-foreground">
                              {project.name}
                            </h3>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              {project.description}
                            </p>
                          </div>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "career" && (
                  <div className="space-y-6">
                    {/* 1. Job-Ready Video Tracks */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Job-Ready Video Tracks
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Curated interview prep, system design, and portfolio-building videos.
                      </p>
                      <div className="mt-3 space-y-3">
                        {[
                          {
                            id: "career-vid-1",
                            title: "Frontend & React Coding Interview Masterclass",
                            duration: "1 hr 15 mins",
                            tag: "Frontend Prep",
                            embedUrl:
                              "https://www.youtube-nocookie.com/embed/bMknfKXIFA8?rel=0&modestbranding=1&iv_load_policy=3",
                          },
                          {
                            id: "career-vid-2",
                            title: "Backend & System Design Interview Walkthrough",
                            duration: "52 mins",
                            tag: "System Design",
                            embedUrl:
                              "https://www.youtube-nocookie.com/embed/i53Gi_K3o7I?rel=0&modestbranding=1&iv_load_policy=3",
                          },
                          {
                            id: "career-vid-3",
                            title: "Building Production AI & RAG Portfolio Projects",
                            duration: "45 mins",
                            tag: "AI Engineering",
                            embedUrl:
                              "https://www.youtube-nocookie.com/embed/tcqEUSNCn8I?rel=0&modestbranding=1&iv_load_policy=3",
                          },
                        ].map((vid) => {
                          const isPlaying = activeCareerVideoId === vid.id;
                          return (
                            <div
                              key={vid.id}
                              className="rounded-2xl border border-border bg-background p-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                                    {vid.tag} • {vid.duration}
                                  </span>
                                  <h3 className="mt-0.5 text-sm font-bold text-foreground">
                                    {vid.title}
                                  </h3>
                                </div>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant={isPlaying ? "secondary" : "default"}
                                  className="rounded-full"
                                  onClick={() =>
                                    setActiveCareerVideoId(isPlaying ? null : vid.id)
                                  }
                                >
                                  <Play className="mr-1.5 h-3.5 w-3.5" />
                                  {isPlaying ? "Close Player" : "Watch"}
                                </Button>
                              </div>
                              {isPlaying && (
                                <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                                  <iframe
                                    src={vid.embedUrl}
                                    title={vid.title}
                                    className="h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Best Open-Source Roadmaps */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Best Career Roadmaps
                      </p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {[
                          {
                            title: "Full-Stack Developer Roadmap",
                            desc: "HTML/CSS, TypeScript, React, Node.js, Postgres & Docker.",
                            url: "https://roadmap.sh/full-stack",
                          },
                          {
                            title: "AI & Data Scientist Roadmap",
                            desc: "Python, Math, ML, LLMs, RAG & MLOps.",
                            url: "https://roadmap.sh/ai-data-scientist",
                          },
                          {
                            title: "Backend Developer Roadmap",
                            desc: "APIs, Caching, Auth, Queues & System Design.",
                            url: "https://roadmap.sh/backend",
                          },
                          {
                            title: "Frontend Developer Roadmap",
                            desc: "React, Accessibility, Testing & Performance.",
                            url: "https://roadmap.sh/frontend",
                          },
                        ].map((rm) => (
                          <a
                            key={rm.title}
                            href={rm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start justify-between gap-2 rounded-2xl border border-border bg-background p-3.5 transition hover:border-primary/50 hover:bg-primary/5"
                          >
                            <div>
                              <h3 className="text-xs font-bold text-foreground">{rm.title}</h3>
                              <p className="mt-1 text-[11px] text-muted-foreground">{rm.desc}</p>
                            </div>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* 3. Live Job Market & Benchmarks */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Live Job Market &amp; Skill Benchmarks
                      </p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-border bg-muted/30 p-3.5">
                          <p className="text-[11px] font-semibold text-primary">Full-Stack + AI</p>
                          <p className="mt-1 text-lg font-bold text-foreground">High Demand</p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            Top skills: TypeScript, React, Postgres, RAG &amp; APIs
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border bg-muted/30 p-3.5">
                          <p className="text-[11px] font-semibold text-primary">Internship → FTE</p>
                          <p className="mt-1 text-lg font-bold text-foreground">3+ Projects</p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            Deployed apps with tests &amp; clean Git history
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border bg-muted/30 p-3.5">
                          <p className="text-[11px] font-semibold text-primary">Live Benchmarks</p>
                          <div className="mt-1.5 flex flex-col gap-1 text-[11px]">
                            <a
                              href="https://survey.stackoverflow.co/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                            >
                              Stack Overflow Survey <ExternalLink className="h-3 w-3" />
                            </a>
                            <a
                              href="https://www.levels.fyi/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                            >
                              Levels.fyi Compensation <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "live" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-muted/30 px-4 py-2.5">
                      <p className="text-xs text-muted-foreground">
                        Auto-detecting live streams across {liveChannels.length} channels • Last checked:{" "}
                        <span className="font-semibold text-foreground">{lastSyncedAt}</span>
                      </p>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 rounded-full text-xs"
                        disabled={isFetchingLive}
                        onClick={() => void detectLiveChannels()}
                      >
                        <RefreshCw
                          className={`mr-1.5 h-3 w-3 ${isFetchingLive ? "animate-spin" : ""}`}
                        />
                        {isFetchingLive ? "Checking..." : "Check Live"}
                      </Button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        {
                          id: "tw-1",
                          name: "ThePrimeagen",
                          topic: "Systems, TypeScript & Performance Engineering",
                          twitchChannel: "theprimeagen",
                        },
                        {
                          id: "tw-2",
                          name: "Tsoding",
                          topic: "Low-Level Programming, Algorithms & Live Coding",
                          twitchChannel: "tsoding",
                        },
                        {
                          id: "tw-3",
                          name: "CodingGarden",
                          topic: "Full-Stack Web Development & Q&A",
                          twitchChannel: "codinggarden",
                        },
                      ].map((ch) => {
                        const parentHost =
                          typeof window !== "undefined"
                            ? window.location.hostname
                            : "localhost";
                        return (
                          <div
                            key={ch.id}
                            className="rounded-2xl border border-border bg-background p-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Live Coding
                              </span>
                              <span className="text-[11px] text-muted-foreground">
                                Free Stream
                              </span>
                            </div>
                            <h2 className="mt-2 text-sm font-bold text-foreground">
                              {ch.name}
                            </h2>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {ch.topic}
                            </p>
                            <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                              <iframe
                                src={`https://player.twitch.tv/?channel=${ch.twitchChannel}&parent=${parentHost}&muted=true`}
                                title={`${ch.name} Live Coding`}
                                className="h-full w-full"
                                allowFullScreen
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === "projects" && (
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="search"
                        value={projectSearchQuery}
                        onChange={(e) => setProjectSearchQuery(e.target.value)}
                        placeholder="Search repositories by name, topic, or category (e.g. react, rag, docker)..."
                        className="w-full rounded-full border border-border bg-background py-2 pl-10 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectCategory("All")}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          selectedProjectCategory === "All"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        All ({TOP_100_GITHUB_PROJECTS.length})
                      </button>
                      {GITHUB_PROJECT_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedProjectCategory(cat)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                            selectedProjectCategory === cat
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {TOP_100_GITHUB_PROJECTS.filter((p) => {
                        const matchesCategory =
                          selectedProjectCategory === "All" ||
                          p.category === selectedProjectCategory;
                        const q = projectSearchQuery.trim().toLowerCase();
                        const matchesQuery =
                          !q ||
                          p.name.toLowerCase().includes(q) ||
                          p.description.toLowerCase().includes(q) ||
                          p.category.toLowerCase().includes(q);
                        return matchesCategory && matchesQuery;
                      }).map((project) => (
                        <a
                          key={project.name}
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-2 rounded-2xl border border-border bg-background p-3.5 transition hover:border-primary/50 hover:bg-primary/5"
                        >
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                              {project.category}
                            </span>
                            <h3 className="mt-0.5 text-xs font-bold text-foreground">
                              {project.name}
                            </h3>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              {project.description}
                            </p>
                          </div>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "career" && (
                  <div className="space-y-6">
                    {/* 1. Job-Ready Video Tracks */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Job-Ready Video Tracks
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Curated interview prep, system design, and portfolio-building videos.
                      </p>
                      <div className="mt-3 space-y-3">
                        {[
                          {
                            id: "career-vid-1",
                            title: "Frontend & React Coding Interview Masterclass",
                            duration: "1 hr 15 mins",
                            tag: "Frontend Prep",
                            embedUrl:
                              "https://www.youtube-nocookie.com/embed/bMknfKXIFA8?rel=0&modestbranding=1&iv_load_policy=3",
                          },
                          {
                            id: "career-vid-2",
                            title: "Backend & System Design Interview Walkthrough",
                            duration: "52 mins",
                            tag: "System Design",
                            embedUrl:
                              "https://www.youtube-nocookie.com/embed/i53Gi_K3o7I?rel=0&modestbranding=1&iv_load_policy=3",
                          },
                          {
                            id: "career-vid-3",
                            title: "Building Production AI & RAG Portfolio Projects",
                            duration: "45 mins",
                            tag: "AI Engineering",
                            embedUrl:
                              "https://www.youtube-nocookie.com/embed/tcqEUSNCn8I?rel=0&modestbranding=1&iv_load_policy=3",
                          },
                        ].map((vid) => {
                          const isPlaying = activeCareerVideoId === vid.id;
                          return (
                            <div
                              key={vid.id}
                              className="rounded-2xl border border-border bg-background p-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                                    {vid.tag} • {vid.duration}
                                  </span>
                                  <h3 className="mt-0.5 text-sm font-bold text-foreground">
                                    {vid.title}
                                  </h3>
                                </div>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant={isPlaying ? "secondary" : "default"}
                                  className="rounded-full"
                                  onClick={() =>
                                    setActiveCareerVideoId(isPlaying ? null : vid.id)
                                  }
                                >
                                  <Play className="mr-1.5 h-3.5 w-3.5" />
                                  {isPlaying ? "Close Player" : "Watch"}
                                </Button>
                              </div>
                              {isPlaying && (
                                <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                                  <iframe
                                    src={vid.embedUrl}
                                    title={vid.title}
                                    className="h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Best Open-Source Roadmaps */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Best Career Roadmaps
                      </p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {[
                          {
                            title: "Full-Stack Developer Roadmap",
                            desc: "HTML/CSS, TypeScript, React, Node.js, Postgres & Docker.",
                            url: "https://roadmap.sh/full-stack",
                          },
                          {
                            title: "AI & Data Scientist Roadmap",
                            desc: "Python, Math, ML, LLMs, RAG & MLOps.",
                            url: "https://roadmap.sh/ai-data-scientist",
                          },
                          {
                            title: "Backend Developer Roadmap",
                            desc: "APIs, Caching, Auth, Queues & System Design.",
                            url: "https://roadmap.sh/backend",
                          },
                          {
                            title: "Frontend Developer Roadmap",
                            desc: "React, Accessibility, Testing & Performance.",
                            url: "https://roadmap.sh/frontend",
                          },
                        ].map((rm) => (
                          <a
                            key={rm.title}
                            href={rm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start justify-between gap-2 rounded-2xl border border-border bg-background p-3.5 transition hover:border-primary/50 hover:bg-primary/5"
                          >
                            <div>
                              <h3 className="text-xs font-bold text-foreground">{rm.title}</h3>
                              <p className="mt-1 text-[11px] text-muted-foreground">{rm.desc}</p>
                            </div>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* 3. Live Job Market & Benchmarks */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Live Job Market &amp; Skill Benchmarks
                      </p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-border bg-muted/30 p-3.5">
                          <p className="text-[11px] font-semibold text-primary">Full-Stack + AI</p>
                          <p className="mt-1 text-lg font-bold text-foreground">High Demand</p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            Top skills: TypeScript, React, Postgres, RAG &amp; APIs
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border bg-muted/30 p-3.5">
                          <p className="text-[11px] font-semibold text-primary">Internship → FTE</p>
                          <p className="mt-1 text-lg font-bold text-foreground">3+ Projects</p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            Deployed apps with tests &amp; clean Git history
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border bg-muted/30 p-3.5">
                          <p className="text-[11px] font-semibold text-primary">Live Benchmarks</p>
                          <div className="mt-1.5 flex flex-col gap-1 text-[11px]">
                            <a
                              href="https://survey.stackoverflow.co/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                            >
                              Stack Overflow Survey <ExternalLink className="h-3 w-3" />
                            </a>
                            <a
                              href="https://www.levels.fyi/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                            >
                              Levels.fyi Compensation <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "roles" && (() => {
                  const selectedRole =
                    IT_ROLES_ROADMAPS.find((r) => r.id === selectedRoleId) ?? IT_ROLES_ROADMAPS[0];
                  if (!selectedRole) return null;
                  return (
                    <div className="space-y-6">
                      {/* Role Selector */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Select an IT Sector Role
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {IT_ROLES_ROADMAPS.map((role) => {
                            const isSelected = role.id === selectedRole.id;
                            return (
                              <button
                                key={role.id}
                                type="button"
                                onClick={() => setSelectedRoleId(role.id)}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                                  isSelected
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                                }`}
                              >
                                <span>{role.title}</span>
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                                    isSelected
                                      ? "bg-primary-foreground/20 text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  {role.category}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selected Role Header */}
                      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-foreground">
                            {selectedRole.title}
                          </h3>
                          <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                            {selectedRole.category}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{selectedRole.tagline}</p>
                      </div>

                      {/* 1. Complete Step-by-Step Roadmap */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Complete Learning Roadmap
                        </p>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {selectedRole.roadmap.map((step) => (
                            <div
                              key={step.phase}
                              className="rounded-2xl border border-border bg-background p-4"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-xs font-bold text-foreground">{step.phase}</h4>
                                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                                  {step.duration}
                                </span>
                              </div>
                              <ul className="mt-2.5 space-y-1">
                                {step.topics.map((topic) => (
                                  <li
                                    key={topic}
                                    className="flex items-center gap-1.5 text-[11px] text-muted-foreground"
                                  >
                                    <CheckCircle2 className="h-3 w-3 shrink-0 text-primary" />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-3 rounded-lg bg-muted/50 px-2.5 py-1.5 text-[11px] font-medium text-foreground">
                                Milestone: {step.milestone}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2. YouTube Videos & Official Sources */}
                      <div className="grid gap-4 lg:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            YouTube Courses &amp; Videos
                          </p>
                          <div className="mt-3 space-y-3">
                            {selectedRole.youtubeVideos.map((vid) => {
                              const videoIdMatch = vid.url.match(/[?&]v=([^&]+)/);
                              const embedUrl = videoIdMatch?.[1]
                                ? `https://www.youtube.com/embed/${videoIdMatch[1]}`
                                : vid.url;
                              return (
                                <div
                                  key={vid.url}
                                  className="overflow-hidden rounded-2xl border border-border bg-background"
                                >
                                  <div className="aspect-video w-full bg-black">
                                    <iframe
                                      src={embedUrl}
                                      title={vid.title}
                                      className="h-full w-full"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                      allowFullScreen
                                      loading="lazy"
                                    />
                                  </div>
                                  <div className="p-3">
                                    <h4 className="text-xs font-bold text-foreground">{vid.title}</h4>
                                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                                      {vid.channel} • {vid.duration}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Official Sources &amp; Documentation
                          </p>
                          <div className="mt-3 space-y-2.5">
                            {selectedRole.sources.map((src) => (
                              <a
                                key={src.url}
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-background p-3.5 transition hover:border-primary/50 hover:bg-primary/5"
                              >
                                <div className="flex items-start gap-2.5">
                                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                  <div>
                                    <h4 className="text-xs font-bold text-foreground">{src.title}</h4>
                                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                                      {src.provider}
                                    </p>
                                  </div>
                                </div>
                                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 3. Company Interview Questions to Practice */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Company Questions to Practice
                        </p>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {selectedRole.companyQuestions.map((q, idx) => (
                            <div
                              key={`${q.company}-${idx}`}
                              className="rounded-2xl border border-border bg-background p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                                  {q.company}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                    {q.topic}
                                  </span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                      q.difficulty === "Hard"
                                        ? "bg-destructive/10 text-destructive"
                                        : q.difficulty === "Medium"
                                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                    }`}
                                  >
                                    {q.difficulty}
                                  </span>
                                </div>
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-foreground">
                                {q.question}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

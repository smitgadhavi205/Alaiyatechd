import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Film,
  GraduationCap,
  Headphones,
  Instagram,
  Layers,
  Linkedin,
  MapPin,
  Megaphone,
  Menu,
  Palette,
  Phone,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlaiyaLogo } from "@/components/AlaiyaLogo";
import {
  InternshipRoadmapQuiz,
  type DomainId,
  type DomainSummary,
} from "@/components/InternshipRoadmapQuiz";
import { InternPortalSection } from "@/components/InternPortalSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { submitInternshipApplication } from "@/lib/internship.functions";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships in Bardoli, Surat — Alaiya Technologies" },
      {
        name: "description",
        content:
          "Hands-on internships in Full-Stack Engineering, AI & Automation, UI/UX Design, Performance Marketing, and AI Video Production at Alaiya Technologies in Bardoli, Surat, Gujarat, India.",
      },
      {
        property: "og:title",
        content: "Internships in Bardoli, Surat — Alaiya Technologies",
      },
      {
        property: "og:description",
        content:
          "Build real products, ship live client work, and learn directly with engineers and creators in Bardoli, Surat, India.",
      },
    ],
  }),
  component: InternshipsPage,
});

const navigation = [
  { label: "Meta & Google Ads", href: "/#marketing" },
  { label: "AI Reels", href: "/#ai-reels" },
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "Internships", href: "/internships" },
  { label: "FAQ", href: "/#faq" },
];

const domainCategories = [
  "All Domains",
  "AI & ML",
  "Full Stack & MERN",
  "Frontend & Backend",
] as const;

type DomainCategory = (typeof domainCategories)[number];

interface SprintPhase {
  phase: string;
  title: string;
  summary: string;
}

interface InternshipDomain {
  id: string;
  title: string;
  category: Exclude<DomainCategory, "All Domains">;
  tagline: string;
  durationOptions: string[];
  mode: string;
  openings: number;
  icon: typeof Code2;
  accent: string;
  skills: string[];
  deliverable: string;
  matcherTags: {
    interest: "code" | "ai" | "design" | "growth";
    style: "builder" | "creative" | "analyst";
  };
  eligibility: string[];
  expectedRole: string[];
  syllabus: string[];
  roadmap: SprintPhase[];
}

const STANDARD_DURATIONS = ["15 Days", "3 Months", "6 Months"];

const internshipDomains: InternshipDomain[] = [
  {
    id: "ai-ml",
    title: "AI / ML",
    category: "AI & ML",
    tagline: "Build predictive models, data pipelines, and applied machine learning systems.",
    durationOptions: STANDARD_DURATIONS,
    mode: "On-site (Bardoli, Surat) / Hybrid",
    openings: 4,
    icon: Bot,
    accent: "text-primary bg-primary/10 border-primary/25",
    skills: ["Python", "Scikit-learn", "Data Pipelines", "Model Evaluation"],
    deliverable: "Trained ML pipeline with evaluation metrics and FastAPI endpoint.",
    matcherTags: { interest: "ai", style: "analyst" },
    eligibility: ["Basic Python & SQL", "Understanding of data structures & math"],
    expectedRole: [
      "Clean and preprocess real-world datasets",
      "Train, evaluate, and tune ML models",
      "Expose model predictions via REST APIs",
    ],
    syllabus: [
      "Python for Data Science & Feature Engineering",
      "Supervised & Unsupervised ML Models",
      "Model Evaluation, Validation & Tuning",
      "Serving ML Models with FastAPI",
    ],
    roadmap: [
      { phase: "Foundation", title: "Data & Feature Engineering", summary: "Clean datasets, exploratory analysis, and baseline models." },
      { phase: "Build Sprint", title: "Model Training & Tuning", summary: "Train, validate, and optimize ML models on real data." },
      { phase: "Production", title: "Deployment & Monitoring", summary: "Serve predictions via FastAPI and track model accuracy." },
    ],
  },
  {
    id: "genai-llm",
    title: "Generative AI & LLM",
    category: "AI & ML",
    tagline: "Design RAG pipelines, AI agents, prompt workflows, and LLM-powered apps.",
    durationOptions: STANDARD_DURATIONS,
    mode: "On-site (Bardoli, Surat) / Hybrid",
    openings: 4,
    icon: Sparkles,
    accent: "text-primary bg-primary/10 border-primary/25",
    skills: ["LLMs", "RAG", "AI Agents", "Vector DBs"],
    deliverable: "Production RAG chatbot or multi-step AI agent with citations.",
    matcherTags: { interest: "ai", style: "builder" },
    eligibility: ["Python or TypeScript basics", "Curiosity for LLM APIs & prompting"],
    expectedRole: [
      "Build document chunking & vector search pipelines",
      "Design tool-calling AI agents with guardrails",
      "Evaluate hallucination rates and response latency",
    ],
    syllabus: [
      "Structured Prompting & Function Calling",
      "Embeddings, Chunking & Vector Databases",
      "RAG Pipelines & Multi-Step AI Agents",
      "Evaluation, Guardrails & Production Deployment",
    ],
    roadmap: [
      { phase: "Foundation", title: "Prompting & Embeddings", summary: "Master structured outputs, chunking, and vector search." },
      { phase: "Build Sprint", title: "RAG & Tool-Calling Agents", summary: "Build retrieval pipelines and autonomous tool-using agents." },
      { phase: "Production", title: "Evaluation & Guardrails", summary: "Measure hallucination rates, latency, and ship to production." },
    ],
  },
  {
    id: "fullstack",
    title: "Full Stack",
    category: "Full Stack & MERN",
    tagline: "Architect end-to-end web applications from database schema to deployed UI.",
    durationOptions: STANDARD_DURATIONS,
    mode: "On-site (Bardoli, Surat) / Hybrid",
    openings: 5,
    icon: Layers,
    accent: "text-primary bg-primary/10 border-primary/25",
    skills: ["TypeScript", "React", "APIs & Auth", "PostgreSQL"],
    deliverable: "Live full-stack SaaS web app with auth, database, and APIs.",
    matcherTags: { interest: "code", style: "builder" },
    eligibility: ["HTML/CSS & JavaScript fundamentals", "Basic Git workflow"],
    expectedRole: [
      "Design relational database schemas and APIs",
      "Build responsive frontend dashboards",
      "Ship end-to-end features with authentication",
    ],
    syllabus: [
      "TypeScript & Modern Full-Stack Architecture",
      "Database Modeling & Authentication",
      "REST / Server Functions & State Management",
      "Testing, Performance & Cloud Deployment",
    ],
    roadmap: [
      { phase: "Foundation", title: "Architecture & Auth", summary: "Set up schema, authentication, and core API routes." },
      { phase: "Build Sprint", title: "Core Product Features", summary: "Build interactive dashboards, forms, and state management." },
      { phase: "Production", title: "Testing & Cloud Deploy", summary: "Optimize performance, handle edge cases, and deploy live." },
    ],
  },
  {
    id: "backend-nodejs",
    title: "Backend (Node.js)",
    category: "Frontend & Backend",
    tagline: "Build scalable REST APIs, background jobs, and secure server logic.",
    durationOptions: STANDARD_DURATIONS,
    mode: "On-site (Bardoli, Surat) / Hybrid",
    openings: 3,
    icon: Code2,
    accent: "text-primary bg-primary/10 border-primary/25",
    skills: ["Node.js", "Express / Fastify", "REST APIs", "Databases"],
    deliverable: "Production Node.js API service with auth, caching, and docs.",
    matcherTags: { interest: "code", style: "analyst" },
    eligibility: ["JavaScript / TypeScript basics", "Understanding of HTTP & JSON"],
    expectedRole: [
      "Design clean RESTful endpoints and middleware",
      "Implement JWT/session auth and database queries",
      "Add validation, rate limiting, and error logging",
    ],
    syllabus: [
      "Node.js Runtime, Async Patterns & TypeScript",
      "Express / Fastify Routing & Validation",
      "Authentication, Role Access & Database Queries",
      "Caching, Rate Limiting & API Deployment",
    ],
    roadmap: [
      { phase: "Foundation", title: "API & Server Foundations", summary: "Design clean routes, middleware, and validation schemas." },
      { phase: "Build Sprint", title: "Data, Auth & Queues", summary: "Implement JWT/session auth, DB queries, and async jobs." },
      { phase: "Production", title: "Security & Scale", summary: "Add rate limiting, logging, error handling, and deploy." },
    ],
  },
  {
    id: "frontend-reactjs",
    title: "Frontend (React.js)",
    category: "Frontend & Backend",
    tagline: "Craft fast, accessible, component-driven interfaces with modern React.",
    durationOptions: STANDARD_DURATIONS,
    mode: "On-site (Bardoli, Surat) / Hybrid",
    openings: 4,
    icon: Palette,
    accent: "text-primary bg-primary/10 border-primary/25",
    skills: ["React.js", "TypeScript", "Tailwind CSS", "State Management"],
    deliverable: "Responsive React.js web app with reusable UI components.",
    matcherTags: { interest: "code", style: "creative" },
    eligibility: ["HTML, CSS & JavaScript basics", "Eye for clean UI & responsiveness"],
    expectedRole: [
      "Build reusable, accessible React components",
      "Integrate REST APIs with loading & error states",
      "Optimize layout responsiveness and performance",
    ],
    syllabus: [
      "Modern React Hooks & Component Patterns",
      "TypeScript & Tailwind CSS Design Systems",
      "Routing, Forms & API Integration",
      "Performance Optimization & Accessibility",
    ],
    roadmap: [
      { phase: "Foundation", title: "Component Architecture", summary: "Build reusable, accessible UI primitives and layouts." },
      { phase: "Build Sprint", title: "State & API Integration", summary: "Connect live APIs, forms, routing, and optimistic UI." },
      { phase: "Production", title: "Polish & Performance", summary: "Optimize bundle size, animations, and mobile responsiveness." },
    ],
  },
  {
    id: "mern-stack",
    title: "MERN Stack",
    category: "Full Stack & MERN",
    tagline: "Ship complete MongoDB, Express, React, and Node.js applications.",
    durationOptions: STANDARD_DURATIONS,
    mode: "On-site (Bardoli, Surat) / Hybrid",
    openings: 5,
    icon: Briefcase,
    accent: "text-primary bg-primary/10 border-primary/25",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    deliverable: "Full MERN web application deployed with live user workflows.",
    matcherTags: { interest: "code", style: "builder" },
    eligibility: ["JavaScript fundamentals", "Basic React or Node.js familiarity"],
    expectedRole: [
      "Model MongoDB collections and Express CRUD APIs",
      "Connect React frontend with secure JWT auth",
      "Deploy and maintain full-stack MERN features",
    ],
    syllabus: [
      "MongoDB Schema Design & Aggregation",
      "Express.js & Node.js REST APIs",
      "React.js Client & State Management",
      "Full-Stack Auth, Security & Deployment",
    ],
    roadmap: [
      { phase: "Foundation", title: "MongoDB & Express API", summary: "Model collections, build CRUD endpoints, and add auth." },
      { phase: "Build Sprint", title: "React Client Integration", summary: "Connect React frontend to Express APIs with clean state." },
      { phase: "Production", title: "Production Deployment", summary: "Harden security, optimize queries, and launch live." },
    ],
  },
];
function InternshipsPage() {
  const scrollProgress = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<DomainCategory>("All Domains");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDomainId, setActiveDomainId] = useState<string>(internshipDomains[0].id);
  const [activeRoadmapIdx, setActiveRoadmapIdx] = useState<number>(0);

  // Interactive Track Matcher state
  const [quizInterest, setQuizInterest] = useState<"code" | "ai" | "design" | "growth">("code");
  const [quizStyle, setQuizStyle] = useState<"builder" | "creative" | "analyst">("builder");

  // Interactive Domain Detail Modal & Application Modal state
  const [detailDomain, setDetailDomain] = useState<InternshipDomain | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [applyDomain, setApplyDomain] = useState<InternshipDomain | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantCollege, setApplicantCollege] = useState("");
  const [applicantPortfolio, setApplicantPortfolio] = useState("");
  const [applicantDuration, setApplicantDuration] = useState("3 Months");
  const [applicantMode, setApplicantMode] = useState("On-site (Bardoli, Surat)");
  const [submittedApplication, setSubmittedApplication] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const recommendedDomain = useMemo(() => {
    const exact = internshipDomains.find(
      (d) => d.matcherTags.interest === quizInterest && d.matcherTags.style === quizStyle
    );
    if (exact) return exact;
    return internshipDomains.find((d) => d.matcherTags.interest === quizInterest) ?? internshipDomains[0];
  }, [quizInterest, quizStyle]);

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return internshipDomains.filter((domain) => {
      const matchesCategory =
        selectedCategory === "All Domains" || domain.category === selectedCategory;
      const matchesQuery =
        !q ||
        domain.title.toLowerCase().includes(q) ||
        domain.tagline.toLowerCase().includes(q) ||
        domain.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeDomain =
    internshipDomains.find((d) => d.id === activeDomainId) ?? internshipDomains[0];

  function openApplyModal(domain: InternshipDomain) {
    setApplyDomain(domain);
    setApplicantDuration(domain.durationOptions[0] ?? "8 Weeks");
    setSubmittedApplication(false);
  }

  async function handleApplicationSubmit(e: FormEvent) {
    e.preventDefault();
    if (!applyDomain || isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await submitInternshipApplication({
        data: {
          domain: applyDomain.title,
          name: applicantName,
          email: applicantEmail,
          phone: applicantPhone,
          college: applicantCollege,
          duration: applicantDuration,
          mode: applicantMode,
          portfolio: applicantPortfolio,
        },
      });
      if (!res.ok) {
        setSubmitError(res.message);
        return;
      }
      setSubmittedApplication(true);
    } catch {
      setSubmitError("Could not submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div
        className="fixed top-0 left-0 z-50 h-0.5 bg-primary transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <AlaiyaLogo />
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition hover:text-foreground ${
                  item.href === "/internships"
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild size="sm" className="rounded-full px-5">
              <Link to="/intern-portal">
                Login
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Button asChild size="sm" className="rounded-full px-4">
              <Link to="/intern-portal">Login</Link>
            </Button>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="w-full rounded-full">
                <Link to="/intern-portal" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
              </Button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                <MapPin className="h-3.5 w-3.5" />
                Bardoli, Surat, Gujarat, India • MSME / UDYAM Registered • Stipend up to ₹3,000
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Launch Your Career With{" "}
                <span className="text-primary">Real-World Internships</span>
              </h1>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Skip dummy assignments. Work alongside engineers, designers, and growth strategists
                in Bardoli, Surat—shipping live software, AI agents, and brand campaigns.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button
                  size="lg"
                  className="rounded-full px-6"
                  onClick={() => {
                    document.getElementById("domains")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore {internshipDomains.length} Domains
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-6"
                  onClick={() => {
                    document.getElementById("track-matcher")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Compass className="mr-2 h-4 w-4" />
                  Find Your Ideal Track
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap Quiz & Resume Builder Side by Side */}
        <section className="border-t border-border/60 bg-slate-50/70 py-14 sm:py-16 dark:bg-muted/20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch lg:px-8">
            {/* Left Card: 25-Question Quiz */}
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgb(15,23,42,0.05)] sm:p-8 dark:border-border dark:bg-card">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-primary/25 dark:bg-primary/10 dark:text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    25-Question Roadmap &amp; Capability Analyzer
                  </span>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-blue-500/15 text-indigo-600 ring-1 ring-indigo-500/15">
                    <Compass className="h-6 w-6" />
                  </div>
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl dark:text-foreground">
                  Not sure which domain suits you most? Find your{" "}
                  <span className="text-indigo-600 dark:text-primary">Top 1, 2 &amp; 3</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-muted-foreground">
                  Choose your starting path, answer 25 diagnostic questions, and get a personalized capability profile plus your Top 3 recommended domains.
                </p>
              </div>

              <div className="mt-8">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => setQuizOpen(true)}
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 text-white shadow-md shadow-indigo-500/20 hover:from-indigo-500 hover:to-blue-500"
                >
                  Start 25-Question Quiz
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Right Card: Internship Resume Builder */}
            <div
              id="resume-builder"
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgb(15,23,42,0.05)] sm:p-8 dark:border-border dark:bg-card"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-primary/25 dark:bg-primary/10 dark:text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    Free Student Tool
                  </span>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-blue-500/15 text-indigo-600 ring-1 ring-indigo-500/15">
                    <Briefcase className="h-6 w-6" />
                  </div>
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl dark:text-foreground">
                  Resume Builder
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-muted-foreground">
                  Build a clean, ATS-friendly, professional resume using simple cards and download it in PDF or Word (.doc) format.
                </p>
              </div>

              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 text-white shadow-md shadow-indigo-500/20 hover:from-indigo-500 hover:to-blue-500"
                >
                  <a href="/resume-builder">
                    Open Resume Builder
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {quizOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-border bg-background p-4 shadow-2xl sm:p-6">
              <button
                type="button"
                onClick={() => setQuizOpen(false)}
                aria-label="Close quiz"
                className="sticky top-2 float-right z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <InternshipRoadmapQuiz
                domains={internshipDomains as unknown as DomainSummary[]}
                onApplyDomain={(domainId: DomainId) => {
                  setQuizOpen(false);
                  const found = internshipDomains.find((d) => d.id === domainId);
                  if (found) openApplyModal(found);
                }}
                onViewDomain={(domainId: DomainId) => {
                  setQuizOpen(false);
                  const found = internshipDomains.find((d) => d.id === domainId);
                  if (found) setDetailDomain(found);
                }}
              />
            </div>
          </div>
        )}

        {/* Domains Filter & Grid */}
        <section id="domains" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground">
                  Internship Domains
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Click any domain to inspect its week-by-week sprint roadmap or apply directly.
                </p>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search skill or domain (e.g. React, AI)..."
                  className="h-10 w-full rounded-full border border-border bg-card pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Category Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {domainCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Domain Cards */}
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredDomains.map((domain) => {
                const Icon = domain.icon;
                const isSelected = activeDomain.id === domain.id;
                return (
                  <div
                    key={domain.id}
                    onClick={() => {
                      setActiveDomainId(domain.id);
                      setActiveRoadmapIdx(0);
                      setDetailDomain(domain);
                    }}
                    className={`group cursor-pointer rounded-2xl border p-6 transition ${
                      isSelected
                        ? "border-primary bg-card shadow-md ring-1 ring-primary/30"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${domain.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                        {domain.openings} {domain.openings === 1 ? "seat" : "seats"} open
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      {domain.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{domain.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {domain.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border/80 bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs">
                      <span className="text-muted-foreground">
                        {domain.durationOptions.join(" / ")}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openApplyModal(domain);
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                      >
                        Apply
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Sprint Roadmap Explorer */}
        <section
          id="roadmap-explorer"
          className="border-t border-border/60 bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                    <GraduationCap className="h-4 w-4" />
                    Interactive Sprint Roadmap
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
                    {activeDomain.title}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {activeDomain.mode} • Deliverable: {activeDomain.deliverable}
                  </p>
                </div>
                <Button
                  className="rounded-full"
                  onClick={() => openApplyModal(activeDomain)}
                >
                  Apply for This Track
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>

              {/* Phase Tabs */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {activeDomain.roadmap.map((step, idx) => (
                  <button
                    key={step.phase}
                    type="button"
                    onClick={() => setActiveRoadmapIdx(idx)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      activeRoadmapIdx === idx
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background hover:border-primary/40"
                    }`}
                  >
                    <span className="text-xs font-semibold text-primary">{step.phase}</span>
                    <div className="mt-1 font-display text-sm font-bold text-foreground">
                      {step.title}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-border/80 bg-muted/40 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Layers className="h-4 w-4 text-primary" />
                  {activeDomain.roadmap[activeRoadmapIdx]?.phase}:{" "}
                  {activeDomain.roadmap[activeRoadmapIdx]?.title}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {activeDomain.roadmap[activeRoadmapIdx]?.summary}
                </p>
              </div>

              {/* Syllabus / What You'll Learn */}
              <div className="mt-6 rounded-2xl border border-border bg-background p-5">
                <h3 className="font-display text-sm font-bold text-foreground">
                  Syllabus — What You&apos;ll Learn
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeDomain.syllabus.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                  Stipend up to ₹3,000/month (Performance-Based)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Govt. Registered (MSME / UDYAM)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Completion Certificate &amp; LOR
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
                  <Briefcase className="h-3.5 w-3.5 text-primary" />
                  Pre-Placement Offer (PPO) Opportunity
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Bardoli, Surat, Gujarat, India
                </span>
              </div>
            </div>
          </div>
        </section>
        <InternPortalSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-slate-950 py-12 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-white">
            <AlaiyaLogo showTechnologies />
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/products" className="hover:text-white">Products</a>
            <a href="/internships" className="hover:text-white">Internships</a>
            <a href="/terms" className="hover:text-white">Terms &amp; Conditions</a>
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3.5 w-3.5" />
              Bardoli, Surat, India
            </span>
            <a href="mailto:support@gadhavi.me" className="inline-flex items-center gap-1 hover:text-white">
              <Headphones className="h-3.5 w-3.5" />
              support@gadhavi.me
            </a>
            <a href="tel:+919426805244" className="inline-flex items-center gap-1 hover:text-white">
              <Phone className="h-3.5 w-3.5" />
              9426805244
            </a>
            <a
              href="https://www.instagram.com/alaiyatech"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
              @alaiyatech
            </a>
            <a
              href="https://www.linkedin.com/company/alaiya-technologies"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
          <p className="text-xs text-slate-500">
            Â© {new Date().getFullYear()} Alaiya Technologies. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Interactive Domain Details Modal */}
      {detailDomain && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${detailDomain.title} details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setDetailDomain(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
              <div>
                <span className="text-xs font-semibold text-primary">
                  {detailDomain.category} • {detailDomain.durationOptions.join(" / ")} • Stipend up to ₹3,000/mo
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                  {detailDomain.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{detailDomain.tagline}</p>
              </div>
              <button
                type="button"
                aria-label="Close domain details"
                onClick={() => setDetailDomain(null)}
                className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="font-display text-sm font-bold text-foreground">Eligibility</h4>
                <ul className="mt-2 space-y-1.5">
                  {detailDomain.eligibility.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-foreground">Expected Role</h4>
                <ul className="mt-2 space-y-1.5">
                  {detailDomain.expectedRole.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-foreground">
                  What You&apos;ll Learn &amp; Syllabus Topics
                </h4>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {detailDomain.syllabus.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {detailDomain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {detailDomain.mode}
              </span>
              <Button
                className="rounded-full"
                onClick={() => {
                  const chosen = detailDomain;
                  setDetailDomain(null);
                  openApplyModal(chosen);
                }}
              >
                Apply for {detailDomain.title}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Application Modal */}
      {applyDomain && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Apply for ${applyDomain.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-primary">
                  Bardoli, Surat • Internship Application
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                  {applyDomain.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close application modal"
                onClick={() => setApplyDomain(null)}
                className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedApplication ? (
              <div className="mt-6 rounded-2xl border border-primary/25 bg-primary/5 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
                <h4 className="mt-3 font-display text-lg font-bold text-foreground">
                  Application Received!
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thanks, {applicantName || "Applicant"}. Our team in Bardoli, Surat will review your
                  profile for <strong>{applyDomain.title}</strong> ({applicantDuration}) and reach
                  out via email or WhatsApp.
                </p>
                <Button
                  className="mt-5 rounded-full"
                  onClick={() => setApplyDomain(null)}
                >
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="mt-5 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your name"
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Phone / WhatsApp
                    </label>
                    <input
                      required
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      College / Background
                    </label>
                    <input
                      required
                      type="text"
                      value={applicantCollege}
                      onChange={(e) => setApplicantCollege(e.target.value)}
                      placeholder="e.g. B.Tech CSE, Bardoli"
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Duration
                    </label>
                    <select
                      value={applicantDuration}
                      onChange={(e) => setApplicantDuration(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    >
                      {applyDomain.durationOptions.map((dur) => (
                        <option key={dur} value={dur}>
                          {dur}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Preferred Mode
                    </label>
                    <select
                      value={applicantMode}
                      onChange={(e) => setApplicantMode(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    >
                      <option value="On-site (Bardoli, Surat)">On-site (Bardoli, Surat)</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">
                    GitHub / Portfolio / LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={applicantPortfolio}
                    onChange={(e) => setApplicantPortfolio(e.target.value)}
                    placeholder="https://github.com/username"
                    className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                  />
                </div>

                {submitError && (
                  <p className="text-xs font-medium text-destructive">{submitError}</p>
                )}

                <Button type="submit" disabled={isSubmitting} className="w-full rounded-full">
                  {isSubmitting ? "Submitting..." : "Submit Internship Application"}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

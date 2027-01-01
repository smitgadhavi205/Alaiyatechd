export interface RoadmapStep {
  phase: string;
  duration: string;
  topics: string[];
  milestone: string;
}

export interface YouTubeResource {
  title: string;
  channel: string;
  url: string;
  duration: string;
}

export interface OfficialSource {
  title: string;
  provider: string;
  url: string;
}

export interface CompanyQuestion {
  company: string;
  question: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
}

export interface ITRoleRoadmap {
  id: string;
  title: string;
  category: "Engineering" | "Data & AI" | "Cloud & Security" | "Quality";
  tagline: string;
  roadmap: RoadmapStep[];
  youtubeVideos: YouTubeResource[];
  sources: OfficialSource[];
  companyQuestions: CompanyQuestion[];
}

export const IT_ROLES_ROADMAPS: ITRoleRoadmap[] = [
  {
    id: "frontend",
    title: "Frontend Developer",
    category: "Engineering",
    tagline: "Build fast, accessible, interactive web interfaces with modern React & TypeScript.",
    roadmap: [
      {
        phase: "1. Web Fundamentals",
        duration: "3-4 Weeks",
        topics: ["Semantic HTML5", "CSS3, Flexbox & Grid", "Responsive Design", "JavaScript ES6+ & DOM"],
        milestone: "Build a responsive portfolio and interactive vanilla JS app.",
      },
      {
        phase: "2. TypeScript & React",
        duration: "4-6 Weeks",
        topics: ["TypeScript Types & Generics", "React Hooks & Lifecycle", "Component Patterns", "Tailwind CSS"],
        milestone: "Create a multi-page React + TypeScript dashboard.",
      },
      {
        phase: "3. State, Routing & APIs",
        duration: "3-4 Weeks",
        topics: ["TanStack Query / Router", "Zustand / Redux Toolkit", "REST & GraphQL Integration", "Form Validation"],
        milestone: "Build a full CRUD app with optimistic updates and auth.",
      },
      {
        phase: "4. Performance & Testing",
        duration: "2-3 Weeks",
        topics: ["Core Web Vitals", "Code Splitting & Lazy Loading", "Vitest & React Testing Library", "Accessibility (a11y)"],
        milestone: "Achieve 95+ Lighthouse score with automated unit tests.",
      },
    ],
    youtubeVideos: [
      {
        title: "How The Web Works & Why It's Important When Building With AI",
        channel: "Traversy Media",
        url: "https://www.youtube.com/watch?v=ciaK4u1QF8o",
        duration: "2026",
      },
      {
        title: "React Course - Beginner's Tutorial for React",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
        duration: "11h 55m",
      },
      {
        title: "TypeScript Tutorial for Beginners",
        channel: "Programming with Mosh",
        url: "https://www.youtube.com/watch?v=d56mG7DezGs",
        duration: "1h 04m",
      },
    ],
    sources: [
      { title: "Frontend Developer Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/frontend" },
      { title: "MDN Web Docs", provider: "Mozilla", url: "https://developer.mozilla.org/" },
      { title: "React Official Documentation", provider: "React", url: "https://react.dev/" },
      { title: "TypeScript Handbook", provider: "Microsoft", url: "https://www.typescriptlang.org/docs/" },
    ],
    companyQuestions: [
      {
        company: "Meta",
        question: "Implement a debounced search input hook in React that cancels stale in-flight requests.",
        difficulty: "Medium",
        topic: "React Hooks & Async",
      },
      {
        company: "Google",
        question: "How does the browser critical rendering path work, and how do you prevent layout shifts (CLS)?",
        difficulty: "Medium",
        topic: "Web Performance",
      },
      {
        company: "Airbnb",
        question: "Design and implement an accessible, keyboard-navigable DateRangePicker component.",
        difficulty: "Hard",
        topic: "UI Architecture & a11y",
      },
      {
        company: "Vercel",
        question: "Explain the differences between SSR, SSG, ISR, and React Server Components.",
        difficulty: "Medium",
        topic: "Rendering Patterns",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Developer",
    category: "Engineering",
    tagline: "Design scalable APIs, databases, authentication, and distributed backend services.",
    roadmap: [
      {
        phase: "1. Language & Runtime",
        duration: "3-4 Weeks",
        topics: ["Node.js / Python / Go", "Async Programming & Event Loop", "Git & Linux CLI", "HTTP/HTTPS & DNS"],
        milestone: "Build a CLI tool and basic HTTP server without frameworks.",
      },
      {
        phase: "2. APIs & Databases",
        duration: "4-6 Weeks",
        topics: ["RESTful API Design", "PostgreSQL & SQL Joins/Indexes", "Drizzle / Prisma ORM", "Redis Caching"],
        milestone: "Design a normalized relational schema and REST API.",
      },
      {
        phase: "3. Auth, Security & Queues",
        duration: "3-4 Weeks",
        topics: ["JWT, OAuth2 & Sessions", "Rate Limiting & CORS", "Message Queues (BullMQ / RabbitMQ)", "WebSockets"],
        milestone: "Implement role-based auth and background job processing.",
      },
      {
        phase: "4. Scalability & Observability",
        duration: "3-4 Weeks",
        topics: ["Docker & Compose", "Load Balancing & Nginx", "Structured Logging & Metrics", "Database Sharding/Replication"],
        milestone: "Containerize and load-test a multi-service backend.",
      },
    ],
    youtubeVideos: [
      {
        title: "Cybersecurity for Back End Developers – Full Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=aFfeYlz90vw",
        duration: "2026",
      },
      {
        title: "Node.js and Express.js - Full Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
        duration: "8h 16m",
      },
      {
        title: "PostgreSQL Tutorial Full Course",
        channel: "Amigoscode",
        url: "https://www.youtube.com/watch?v=qw--VYLpxG4",
        duration: "4h 19m",
      },
      {
        title: "System Design for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=m8Icp_Cid5o",
        duration: "1h 25m",
      },
    ],
    sources: [
      { title: "Backend Developer Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/backend" },
      { title: "PostgreSQL Documentation", provider: "PostgreSQL", url: "https://www.postgresql.org/docs/" },
      { title: "Node.js Official Docs", provider: "OpenJS", url: "https://nodejs.org/en/docs" },
      { title: "System Design Primer", provider: "GitHub", url: "https://github.com/donnemartin/system-design-primer" },
    ],
    companyQuestions: [
      {
        company: "Stripe",
        question: "How do you design an idempotent payment API to safely handle network retries?",
        difficulty: "Hard",
        topic: "API Design & Reliability",
      },
      {
        company: "Amazon",
        question: "Design a distributed rate limiter using Redis for 100k requests/second.",
        difficulty: "Hard",
        topic: "System Design & Caching",
      },
      {
        company: "Uber",
        question: "Explain database indexing (B-Tree vs Hash) and how to diagnose a slow SQL query.",
        difficulty: "Medium",
        topic: "Databases",
      },
      {
        company: "Netflix",
        question: "How do circuit breakers and fallback strategies prevent cascading failures in microservices?",
        difficulty: "Medium",
        topic: "Distributed Systems",
      },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Engineer",
    category: "Engineering",
    tagline: "Own end-to-end product delivery from database schema to polished user interface.",
    roadmap: [
      {
        phase: "1. Core Web & TypeScript",
        duration: "4 Weeks",
        topics: ["HTML/CSS/Tailwind", "TypeScript End-to-End", "Git Workflows", "Browser & HTTP Basics"],
        milestone: "Ship a responsive static site with clean TypeScript.",
      },
      {
        phase: "2. Full-Stack Framework",
        duration: "5-6 Weeks",
        topics: ["React + Next.js / TanStack Start", "Server Actions & API Routes", "Form Handling & Zod", "Auth (OAuth / BetterAuth)"],
        milestone: "Build a SaaS-style app with login and protected routes.",
      },
      {
        phase: "3. Data Layer & Storage",
        duration: "3-4 Weeks",
        topics: ["PostgreSQL + Drizzle/Prisma", "File Uploads (S3/R2)", "Search & Filtering", "Caching Strategies"],
        milestone: "Add persistent database storage, search, and file uploads.",
      },
      {
        phase: "4. Deployment & CI/CD",
        duration: "2-3 Weeks",
        topics: ["GitHub Actions", "Docker Basics", "Edge & Cloud Deployment", "Error Monitoring (Sentry)"],
        milestone: "Deploy with automated CI/CD checks and preview environments.",
      },
    ],
    youtubeVideos: [
      {
        title: "Full Stack Web Development for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=nu_pCVPKzTk",
        duration: "7h 29m",
      },
      {
        title: "Next.js App Router Full Course",
        channel: "JavaScript Mastery",
        url: "https://www.youtube.com/watch?v=wm5gMKuwSYk",
        duration: "3h 30m",
      },
    ],
    sources: [
      { title: "Full Stack Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/full-stack" },
      { title: "The Odin Project", provider: "Open Source", url: "https://www.theodinproject.com/" },
      { title: "Full Stack Open", provider: "Univ. of Helsinki", url: "https://fullstackopen.com/en/" },
    ],
    companyQuestions: [
      {
        company: "Shopify",
        question: "Design a multi-tenant e-commerce storefront with real-time inventory updates.",
        difficulty: "Hard",
        topic: "Full-Stack Architecture",
      },
      {
        company: "Linear",
        question: "How would you implement optimistic UI updates with offline sync and conflict resolution?",
        difficulty: "Hard",
        topic: "State & Sync",
      },
      {
        company: "Atlassian",
        question: "Walk through how you secure a full-stack app against XSS, CSRF, and SQL injection.",
        difficulty: "Medium",
        topic: "Web Security",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud Engineer",
    category: "Cloud & Security",
    tagline: "Automate infrastructure, CI/CD pipelines, containers, and cloud reliability.",
    roadmap: [
      {
        phase: "1. Linux, Networking & Scripting",
        duration: "4 Weeks",
        topics: ["Linux Administration & Bash", "TCP/IP, DNS, HTTP, TLS", "Python / Go Scripting", "Git & SSH"],
        milestone: "Automate server setup and log parsing with Bash/Python.",
      },
      {
        phase: "2. Containers & Orchestration",
        duration: "4-5 Weeks",
        topics: ["Docker & Multi-stage Builds", "Docker Compose", "Kubernetes Pods, Services & Ingress", "Helm Charts"],
        milestone: "Deploy a multi-tier app on a local Kubernetes cluster.",
      },
      {
        phase: "3. Cloud & Infrastructure as Code",
        duration: "4-5 Weeks",
        topics: ["AWS / GCP Core Services", "Terraform Modules & State", "IAM & VPC Networking", "Serverless Basics"],
        milestone: "Provision a VPC, compute, and RDS database using Terraform.",
      },
      {
        phase: "4. CI/CD & Observability",
        duration: "3 Weeks",
        topics: ["GitHub Actions / GitLab CI", "Prometheus & Grafana", "ELK / Loki Logging", "Blue-Green & Canary Deploys"],
        milestone: "Build a zero-downtime CI/CD pipeline with alerting.",
      },
    ],
    youtubeVideos: [
      {
        title: "Give Me 8 Minutes and Docker Will Finally Make Sense",
        channel: "TechWorld with Nana",
        url: "https://www.youtube.com/watch?v=0spp_CRM3tQ",
        duration: "2026",
      },
      {
        title: "Give Me 8 Minutes and I'll Explain AIOps",
        channel: "TechWorld with Nana",
        url: "https://www.youtube.com/watch?v=D2Vxjk-8w7A",
        duration: "2026",
      },
      {
        title: "Kubernetes Tutorial for Beginners",
        channel: "TechWorld with Nana",
        url: "https://www.youtube.com/watch?v=X48VuDVv0do",
        duration: "3h 36m",
      },
      {
        title: "Terraform Course - Automate your AWS cloud infrastructure",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=SLB_c_ayRMo",
        duration: "2h 11m",
      },
    ],
    sources: [
      { title: "DevOps Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/devops" },
      { title: "Kubernetes Official Docs", provider: "CNCF", url: "https://kubernetes.io/docs/home/" },
      { title: "Terraform Documentation", provider: "HashiCorp", url: "https://developer.hashicorp.com/terraform/docs" },
    ],
    companyQuestions: [
      {
        company: "Google",
        question: "A Kubernetes Pod is stuck in CrashLoopBackOff. Walk through your exact debugging steps.",
        difficulty: "Medium",
        topic: "Kubernetes",
      },
      {
        company: "Amazon",
        question: "How do you design a highly available, multi-AZ architecture on AWS with automated failover?",
        difficulty: "Hard",
        topic: "Cloud Architecture",
      },
      {
        company: "Datadog",
        question: "Explain the difference between metrics, logs, and distributed traces, and when to use each.",
        difficulty: "Easy",
        topic: "Observability",
      },
    ],
  },
  {
    id: "data-ml",
    title: "Data Scientist & ML Engineer",
    category: "Data & AI",
    tagline: "Turn raw data into predictive models, insights, and production ML pipelines.",
    roadmap: [
      {
        phase: "1. Python, SQL & Math",
        duration: "4 Weeks",
        topics: ["Python & NumPy", "Advanced SQL & Window Functions", "Linear Algebra & Calculus", "Probability & Statistics"],
        milestone: "Complete exploratory data analysis on a real-world dataset.",
      },
      {
        phase: "2. Data Wrangling & Visualization",
        duration: "3-4 Weeks",
        topics: ["Pandas & Polars", "Matplotlib & Seaborn", "Feature Engineering", "A/B Testing"],
        milestone: "Build a clean feature pipeline and statistical A/B test report.",
      },
      {
        phase: "3. Classical ML & Deep Learning",
        duration: "5-6 Weeks",
        topics: ["Scikit-Learn (Regression, Trees, Clustering)", "XGBoost & LightGBM", "PyTorch Fundamentals", "Model Evaluation"],
        milestone: "Train, tune, and benchmark a tabular and neural model.",
      },
      {
        phase: "4. MLOps & Deployment",
        duration: "3 Weeks",
        topics: ["FastAPI Model Serving", "MLflow Experiment Tracking", "Data Drift Monitoring", "Dockerized Inference"],
        milestone: "Deploy a trained model behind a REST API with tracking.",
      },
    ],
    youtubeVideos: [
      {
        title: "Machine Learning for Everybody",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=i_LwzRVP7bg",
        duration: "3h 53m",
      },
      {
        title: "StatQuest: Machine Learning Fundamentals",
        channel: "StatQuest with Josh Starmer",
        url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
        duration: "Playlist",
      },
      {
        title: "PyTorch for Deep Learning & Machine Learning",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=V_xro1bcAuA",
        duration: "25h 37m",
      },
    ],
    sources: [
      { title: "AI and Data Scientist Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/ai-data-scientist" },
      { title: "Kaggle Learn", provider: "Kaggle", url: "https://www.kaggle.com/learn" },
      { title: "Scikit-Learn User Guide", provider: "Scikit-Learn", url: "https://scikit-learn.org/stable/user_guide.html" },
    ],
    companyQuestions: [
      {
        company: "Netflix",
        question: "How would you design and evaluate an A/B test for a new homepage recommendation algorithm?",
        difficulty: "Hard",
        topic: "Experimentation & Stats",
      },
      {
        company: "Meta",
        question: "Explain the bias-variance tradeoff and how regularization (L1 vs L2) affects it.",
        difficulty: "Medium",
        topic: "ML Theory",
      },
      {
        company: "Spotify",
        question: "How do you handle severe class imbalance when training a fraud or churn classifier?",
        difficulty: "Medium",
        topic: "Applied ML",
      },
    ],
  },
  {
    id: "genai",
    title: "AI / GenAI & LLM Engineer",
    category: "Data & AI",
    tagline: "Build production LLM apps, RAG pipelines, AI agents, and evaluation harnesses.",
    roadmap: [
      {
        phase: "1. LLM Foundations & APIs",
        duration: "2-3 Weeks",
        topics: ["Transformers & Attention Intuition", "Tokenization & Context Windows", "Structured Outputs & Tool Calling", "Prompt Engineering"],
        milestone: "Build a structured-output CLI assistant using an LLM API.",
      },
      {
        phase: "2. RAG & Vector Search",
        duration: "3-4 Weeks",
        topics: ["Text Chunking Strategies", "Embeddings & Semantic Search", "Vector DBs (pgvector, Qdrant, Pinecone)", "Hybrid Search & Reranking"],
        milestone: "Build a document Q&A system with citations and hybrid search.",
      },
      {
        phase: "3. AI Agents & Workflows",
        duration: "3-4 Weeks",
        topics: ["ReAct & Tool-Use Loops", "Memory & State Management", "Multi-Agent Orchestration", "Streaming UIs"],
        milestone: "Create an autonomous research/coding agent with tool use.",
      },
      {
        phase: "4. Evals, Guardrails & Optimization",
        duration: "3 Weeks",
        topics: ["LLM-as-a-Judge Evals", "Hallucination & Latency Reduction", "Prompt Injection Defense", "Fine-Tuning (LoRA)"],
        milestone: "Set up an automated eval suite measuring accuracy and latency.",
      },
    ],
    youtubeVideos: [
      {
        title: "Build AI Agents From Scratch with JavaScript – Full Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=mIIqpQvEkH8",
        duration: "2026",
      },
      {
        title: "AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=5tigibIvyFo",
        duration: "2026",
      },
    ],
    sources: [
      { title: "AI Engineer Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/ai-engineer" },
      { title: "Hugging Face LLM Course", provider: "Hugging Face", url: "https://huggingface.co/learn/llm-course" },
      { title: "Anthropic Prompt Engineering Guide", provider: "Anthropic", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
    ],
    companyQuestions: [
      {
        company: "OpenAI",
        question: "How do you evaluate a RAG system when ground-truth answers are subjective or evolving?",
        difficulty: "Hard",
        topic: "LLM Evaluation",
      },
      {
        company: "Anthropic",
        question: "Design a guardrail layer to detect and mitigate prompt injection in an agentic workflow.",
        difficulty: "Hard",
        topic: "AI Safety & Security",
      },
      {
        company: "Perplexity",
        question: "How do you reduce end-to-end latency in a multi-step RAG + synthesis pipeline?",
        difficulty: "Medium",
        topic: "Inference & Latency",
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst / Engineer",
    category: "Cloud & Security",
    tagline: "Protect systems, networks, and applications through threat detection and pentesting.",
    roadmap: [
      {
        phase: "1. Networking & OS Internals",
        duration: "4 Weeks",
        topics: ["OSI Model, TCP/IP & Wireshark", "Linux Permissions & Processes", "Windows Active Directory", "Cryptography Basics"],
        milestone: "Analyze network packet captures and harden a Linux VM.",
      },
      {
        phase: "2. Web & App Security",
        duration: "4 Weeks",
        topics: ["OWASP Top 10", "SQLi, XSS, SSRF & IDOR", "Burp Suite", "Secure Code Review"],
        milestone: "Complete OWASP Juice Shop challenges and write a pentest report.",
      },
      {
        phase: "3. Defensive Security & SOC",
        duration: "4 Weeks",
        topics: ["SIEM (Splunk / Wazuh)", "Incident Response Lifecycle", "MITRE ATT&CK Framework", "Log Analysis"],
        milestone: "Simulate and detect a brute-force and privilege escalation attack.",
      },
      {
        phase: "4. Cloud Security & Automation",
        duration: "3 Weeks",
        topics: ["IAM Least Privilege", "Container & K8s Security", "Python Security Scripting", "Vulnerability Scanning"],
        milestone: "Automate cloud misconfiguration checks in CI/CD.",
      },
    ],
    youtubeVideos: [
      {
        title: "Cybersecurity for Back End Developers – Full Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=aFfeYlz90vw",
        duration: "2026",
      },
      {
        title: "Cybersecurity Full Course for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=U_P23SqJaDc",
        duration: "4h 00m",
      },
      {
        title: "Ethical Hacking / Penetration Testing Full Course",
        channel: "NetworkChuck / freeCodeCamp",
        url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
        duration: "15h 00m",
      },
    ],
    sources: [
      { title: "Cyber Security Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/cyber-security" },
      { title: "OWASP Top 10", provider: "OWASP", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", provider: "PortSwigger", url: "https://portswigger.net/web-security" },
    ],
    companyQuestions: [
      {
        company: "CrowdStrike",
        question: "Walk through how you would investigate a suspicious outbound connection from a production server.",
        difficulty: "Medium",
        topic: "Incident Response",
      },
      {
        company: "Cloudflare",
        question: "Explain how TLS 1.3 handshake works and how DDoS mitigation operates at Layer 3/4 vs Layer 7.",
        difficulty: "Hard",
        topic: "Network Security",
      },
      {
        company: "Okta",
        question: "What are the security risks of storing JWTs in localStorage vs HttpOnly cookies?",
        difficulty: "Medium",
        topic: "AppSec & Auth",
      },
    ],
  },
  {
    id: "qa-automation",
    title: "QA & Test Automation Engineer",
    category: "Quality",
    tagline: "Ensure software reliability with automated E2E, API, and performance testing.",
    roadmap: [
      {
        phase: "1. Testing Fundamentals",
        duration: "2-3 Weeks",
        topics: ["Test Pyramid & Test Plans", "Boundary & Equivalence Testing", "Bug Reporting & Jira", "Git & TypeScript/Python"],
        milestone: "Write a complete test plan and bug report for a web app.",
      },
      {
        phase: "2. UI & E2E Automation",
        duration: "4 Weeks",
        topics: ["Playwright / Cypress", "Page Object Model", "Locators & Auto-Waiting", "Visual Regression Testing"],
        milestone: "Automate a full checkout/auth E2E suite in Playwright.",
      },
      {
        phase: "3. API & Contract Testing",
        duration: "3 Weeks",
        topics: ["Postman & Newman", "REST API Assertions", "Mocking & Test Data Management", "Contract Testing"],
        milestone: "Build an automated API test suite with schema validation.",
      },
      {
        phase: "4. CI/CD & Performance",
        duration: "2-3 Weeks",
        topics: ["Running Tests in GitHub Actions", "Parallelization & Sharding", "k6 Load Testing", "Flaky Test Debugging"],
        milestone: "Integrate E2E + k6 load tests into a CI pipeline.",
      },
    ],
    youtubeVideos: [
      {
        title: "Software Testing Full Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=u6QfIXgjwGQ",
        duration: "4h 30m",
      },
      {
        title: "API Testing with Postman",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=VywxIQ2ZXw4",
        duration: "2h 06m",
      },
    ],
    sources: [
      { title: "QA Engineer Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/qa" },
      { title: "Playwright Official Docs", provider: "Microsoft", url: "https://playwright.dev/docs/intro" },
      { title: "k6 Load Testing Docs", provider: "Grafana", url: "https://grafana.com/docs/k6/latest/" },
    ],
    companyQuestions: [
      {
        company: "Microsoft",
        question: "How do you diagnose and eliminate flaky E2E tests in a CI/CD pipeline?",
        difficulty: "Medium",
        topic: "Test Reliability",
      },
      {
        company: "Atlassian",
        question: "How do you decide what belongs in unit tests vs integration tests vs E2E tests?",
        difficulty: "Easy",
        topic: "Test Strategy",
      },
      {
        company: "PayPal",
        question: "Design a test strategy for a payment checkout flow including edge cases and failure modes.",
        difficulty: "Medium",
        topic: "QA Architecture",
      },
    ],
  },
  {
    id: "fde",
    title: "Forward Deployed Engineer (FDE)",
    category: "Engineering",
    tagline: "Embed with enterprise customers to architect, integrate, and ship production software & AI systems.",
    roadmap: [
      {
        phase: "1. Full-Stack & Rapid Prototyping",
        duration: "4 Weeks",
        topics: ["TypeScript & Python", "React / Next.js", "FastAPI / Node.js", "SQL & Data Modeling"],
        milestone: "Build and demo a working end-to-end prototype from an ambiguous spec in 48 hours.",
      },
      {
        phase: "2. Enterprise Integration & Data",
        duration: "4 Weeks",
        topics: ["REST, GraphQL & Webhooks", "ETL & Data Pipelines", "SSO / SAML / OAuth2", "Snowflake / BigQuery / Postgres"],
        milestone: "Integrate a legacy data source into a unified API and analytics dashboard.",
      },
      {
        phase: "3. Cloud, Security & Production Ops",
        duration: "3-4 Weeks",
        topics: ["Docker & Kubernetes", "VPCs, Firewalls & IAM", "Logging, Metrics & Alerting", "SOC2 / Enterprise Compliance"],
        milestone: "Deploy a containerized customer solution with observability and zero-downtime updates.",
      },
      {
        phase: "4. Customer Discovery & Architecture",
        duration: "2-3 Weeks",
        topics: ["Scoping Ambiguous Problems", "Technical Stakeholder Demos", "Tradeoff Analysis", "Production SLAs"],
        milestone: "Lead a mock customer discovery session and present a production architecture plan.",
      },
    ],
    youtubeVideos: [
      {
        title: "System Design for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=m8Icp_Cid5o",
        duration: "1h 25m",
      },
      {
        title: "APIs for Beginners - How to use an API",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=GZvSYJDk-us",
        duration: "2h 19m",
      },
    ],
    sources: [
      { title: "Software Architect Roadmap", provider: "roadmap.sh", url: "https://roadmap.sh/software-architect" },
      { title: "System Design Primer", provider: "GitHub", url: "https://github.com/donnemartin/system-design-primer" },
      { title: "Palantir Engineering Blog", provider: "Palantir", url: "https://blog.palantir.com/" },
    ],
    companyQuestions: [
      {
        company: "Palantir",
        question: "A hospital has 5 disconnected legacy databases and needs a live bed-allocation dashboard in 2 weeks. How do you scope and build it?",
        difficulty: "Hard",
        topic: "Solution Architecture",
      },
      {
        company: "Scale AI",
        question: "How do you integrate an LLM evaluation pipeline into an enterprise customer's air-gapped or VPC-restricted environment?",
        difficulty: "Hard",
        topic: "Enterprise AI Integration",
      },
      {
        company: "Databricks",
        question: "A customer's nightly ETL job is timing out as data volume grew 10x. How do you diagnose and optimize it?",
        difficulty: "Medium",
        topic: "Data Engineering",
      },
      {
        company: "OpenAI",
        question: "Walk through how you would handle conflicting requirements between a customer's security team and product team.",
        difficulty: "Medium",
        topic: "Customer & Stakeholder Alignment",
      },
    ],
  },
];

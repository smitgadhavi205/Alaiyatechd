export interface GitHubProject {
  name: string;
  category:
    | "Frontend & UI"
    | "Backend & APIs"
    | "Full-Stack"
    | "AI, LLMs & RAG"
    | "Databases"
    | "DevOps & Cloud"
    | "DevTools & CLIs"
    | "Testing & Quality"
    | "Security & Auth"
    | "Systems & Learning";
  description: string;
  url: string;
}

export const GITHUB_PROJECT_CATEGORIES: GitHubProject["category"][] = [
  "Frontend & UI",
  "Backend & APIs",
  "Full-Stack",
  "AI, LLMs & RAG",
  "Databases",
  "DevOps & Cloud",
  "DevTools & CLIs",
  "Testing & Quality",
  "Security & Auth",
  "Systems & Learning",
];

export const TOP_100_GITHUB_PROJECTS: GitHubProject[] = [
  // 1. Frontend & UI (10)
  { name: "facebook/react", category: "Frontend & UI", description: "Declarative UI library with Fiber reconciler & hooks.", url: "https://github.com/facebook/react" },
  { name: "vuejs/core", category: "Frontend & UI", description: "Progressive JS framework with proxy-based reactivity.", url: "https://github.com/vuejs/core" },
  { name: "sveltejs/svelte", category: "Frontend & UI", description: "Compiler-first UI framework with zero virtual DOM.", url: "https://github.com/sveltejs/svelte" },
  { name: "solidjs/solid", category: "Frontend & UI", description: "Fine-grained reactive UI library without VDOM.", url: "https://github.com/solidjs/solid" },
  { name: "tailwindlabs/tailwindcss", category: "Frontend & UI", description: "Utility-first CSS compiler and design system.", url: "https://github.com/tailwindlabs/tailwindcss" },
  { name: "shadcn-ui/ui", category: "Frontend & UI", description: "Accessible Radix + Tailwind component architecture.", url: "https://github.com/shadcn-ui/ui" },
  { name: "TanStack/router", category: "Frontend & UI", description: "Type-safe routing with search params & loaders.", url: "https://github.com/TanStack/router" },
  { name: "TanStack/query", category: "Frontend & UI", description: "Async state management, caching & background sync.", url: "https://github.com/TanStack/query" },
  { name: "pmndrs/zustand", category: "Frontend & UI", description: "Minimalist flux state management in ~1KB.", url: "https://github.com/pmndrs/zustand" },
  { name: "lucide-icons/lucide", category: "Frontend & UI", description: "Clean, tree-shakeable SVG icon library.", url: "https://github.com/lucide-icons/lucide" },

  // 2. Backend & APIs (10)
  { name: "expressjs/express", category: "Backend & APIs", description: "Minimalist Node.js HTTP server & middleware pattern.", url: "https://github.com/expressjs/express" },
  { name: "fastify/fastify", category: "Backend & APIs", description: "High-performance schema-based Node.js web framework.", url: "https://github.com/fastify/fastify" },
  { name: "honojs/hono", category: "Backend & APIs", description: "Ultrafast Web Standard router for Edge & Node.", url: "https://github.com/honojs/hono" },
  { name: "nestjs/nest", category: "Backend & APIs", description: "Modular TypeScript backend with DI & decorators.", url: "https://github.com/nestjs/nest" },
  { name: "fastapi/fastapi", category: "Backend & APIs", description: "Modern Python async API framework with OpenAPI.", url: "https://github.com/fastapi/fastapi" },
  { name: "gin-gonic/gin", category: "Backend & APIs", description: "High-throughput Go HTTP web framework.", url: "https://github.com/gin-gonic/gin" },
  { name: "trpc/trpc", category: "Backend & APIs", description: "End-to-end typesafe APIs without schemas or codegen.", url: "https://github.com/trpc/trpc" },
  { name: "graphql/graphql-js", category: "Backend & APIs", description: "Reference GraphQL execution engine in JS.", url: "https://github.com/graphql/graphql-js" },
  { name: "socketio/socket.io", category: "Backend & APIs", description: "Real-time bidirectional WebSocket event engine.", url: "https://github.com/socketio/socket.io" },
  { name: "colinhacks/zod", category: "Backend & APIs", description: "TypeScript-first schema validation with static inference.", url: "https://github.com/colinhacks/zod" },

  // 3. Full-Stack (10)
  { name: "vercel/next.js", category: "Full-Stack", description: "React full-stack framework with RSC & App Router.", url: "https://github.com/vercel/next.js" },
  { name: "remix-run/remix", category: "Full-Stack", description: "Web-standards full-stack React framework.", url: "https://github.com/remix-run/remix" },
  { name: "withastro/astro", category: "Full-Stack", description: "Islands architecture for content-driven websites.", url: "https://github.com/withastro/astro" },
  { name: "nuxt/nuxt", category: "Full-Stack", description: "Intuitive Vue full-stack framework with Nitro.", url: "https://github.com/nuxt/nuxt" },
  { name: "sveltejs/kit", category: "Full-Stack", description: "Full-stack Svelte framework with file-based routing.", url: "https://github.com/sveltejs/kit" },
  { name: "calcom/cal.com", category: "Full-Stack", description: "Open-source scheduling infrastructure (Next.js + Prisma).", url: "https://github.com/calcom/cal.com" },
  { name: "dubinc/dub", category: "Full-Stack", description: "Modern link management platform on Next.js & Tinybird.", url: "https://github.com/dubinc/dub" },
  { name: "formbricks/formbricks", category: "Full-Stack", description: "Open-source experience management & survey platform.", url: "https://github.com/formbricks/formbricks" },
  { name: "twentyhq/twenty", category: "Full-Stack", description: "Open-source modern CRM built with TypeScript & GraphQL.", url: "https://github.com/twentyhq/twenty" },
  { name: "documenso/documenso", category: "Full-Stack", description: "Open-source DocuSign alternative with PDF signing.", url: "https://github.com/documenso/documenso" },

  // 4. AI, LLMs & RAG (10)
  { name: "langchain-ai/langchain", category: "AI, LLMs & RAG", description: "Framework for composing LLM chains & agents.", url: "https://github.com/langchain-ai/langchain" },
  { name: "run-llama/llama_index", category: "AI, LLMs & RAG", description: "Data framework for indexing & querying LLMs (RAG).", url: "https://github.com/run-llama/llama_index" },
  { name: "ollama/ollama", category: "AI, LLMs & RAG", description: "Run open-weight LLMs locally with a simple REST API.", url: "https://github.com/ollama/ollama" },
  { name: "ggerganov/llama.cpp", category: "AI, LLMs & RAG", description: "C/C++ LLM inference engine with quantization.", url: "https://github.com/ggerganov/llama.cpp" },
  { name: "huggingface/transformers", category: "AI, LLMs & RAG", description: "State-of-the-art ML models for PyTorch & JAX.", url: "https://github.com/huggingface/transformers" },
  { name: "vllm-project/vllm", category: "AI, LLMs & RAG", description: "High-throughput LLM serving with PagedAttention.", url: "https://github.com/vllm-project/vllm" },
  { name: "vercel/ai", category: "AI, LLMs & RAG", description: "TypeScript SDK for streaming AI UIs & tool calls.", url: "https://github.com/vercel/ai" },
  { name: "open-webui/open-webui", category: "AI, LLMs & RAG", description: "Self-hosted ChatGPT-style UI for Ollama & OpenAI.", url: "https://github.com/open-webui/open-webui" },
  { name: "langgenius/dify", category: "AI, LLMs & RAG", description: "Visual LLM workflow, RAG & agent orchestration.", url: "https://github.com/langgenius/dify" },
  { name: "chroma-core/chroma", category: "AI, LLMs & RAG", description: "AI-native open-source embedding & vector database.", url: "https://github.com/chroma-core/chroma" },

  // 5. Databases (10)
  { name: "supabase/supabase", category: "Databases", description: "Open-source Postgres platform with Auth & Realtime.", url: "https://github.com/supabase/supabase" },
  { name: "drizzle-team/drizzle-orm", category: "Databases", description: "Headless TypeScript ORM with zero-overhead SQL.", url: "https://github.com/drizzle-team/drizzle-orm" },
  { name: "prisma/prisma", category: "Databases", description: "Next-gen Node.js & TypeScript ORM with migrations.", url: "https://github.com/prisma/prisma" },
  { name: "postgres/postgres", category: "Databases", description: "World's most advanced open-source relational database.", url: "https://github.com/postgres/postgres" },
  { name: "redis/redis", category: "Databases", description: "In-memory data structure store, cache & broker.", url: "https://github.com/redis/redis" },
  { name: "qdrant/qdrant", category: "Databases", description: "High-performance Rust vector similarity search engine.", url: "https://github.com/qdrant/qdrant" },
  { name: "pocketbase/pocketbase", category: "Databases", description: "Open-source Go backend in 1 file with SQLite.", url: "https://github.com/pocketbase/pocketbase" },
  { name: "appwrite/appwrite", category: "Databases", description: "End-to-end backend server for web & mobile apps.", url: "https://github.com/appwrite/appwrite" },
  { name: "duckdb/duckdb", category: "Databases", description: "In-process analytical SQL database (OLAP).", url: "https://github.com/duckdb/duckdb" },
  { name: "ClickHouse/ClickHouse", category: "Databases", description: "Column-oriented DBMS for real-time analytics.", url: "https://github.com/ClickHouse/ClickHouse" },

  // 6. DevOps & Cloud (10)
  { name: "kubernetes/kubernetes", category: "DevOps & Cloud", description: "Production-grade container orchestration system.", url: "https://github.com/kubernetes/kubernetes" },
  { name: "moby/moby", category: "DevOps & Cloud", description: "Collaborative container ecosystem behind Docker.", url: "https://github.com/moby/moby" },
  { name: "hashicorp/terraform", category: "DevOps & Cloud", description: "Infrastructure as Code (IaC) provisioning tool.", url: "https://github.com/hashicorp/terraform" },
  { name: "prometheus/prometheus", category: "DevOps & Cloud", description: "Time-series monitoring & alerting toolkit.", url: "https://github.com/prometheus/prometheus" },
  { name: "grafana/grafana", category: "DevOps & Cloud", description: "Observability dashboards for metrics & logs.", url: "https://github.com/grafana/grafana" },
  { name: "traefik/traefik", category: "DevOps & Cloud", description: "Cloud-native reverse proxy & load balancer.", url: "https://github.com/traefik/traefik" },
  { name: "coollabsio/coolify", category: "DevOps & Cloud", description: "Open-source self-hostable Heroku/Vercel alternative.", url: "https://github.com/coollabsio/coolify" },
  { name: "nektos/act", category: "DevOps & Cloud", description: "Run GitHub Actions locally using Docker.", url: "https://github.com/nektos/act" },
  { name: "caddyserver/caddy", category: "DevOps & Cloud", description: "Fast web server with automatic HTTPS.", url: "https://github.com/caddyserver/caddy" },
  { name: "ansible/ansible", category: "DevOps & Cloud", description: "Agentless IT automation & configuration management.", url: "https://github.com/ansible/ansible" },

  // 7. DevTools & CLIs (10)
  { name: "vitejs/vite", category: "DevTools & CLIs", description: "Next-gen frontend build tool with native ESM.", url: "https://github.com/vitejs/vite" },
  { name: "evanw/esbuild", category: "DevTools & CLIs", description: "Extremely fast JavaScript/TypeScript bundler in Go.", url: "https://github.com/evanw/esbuild" },
  { name: "oven-sh/bun", category: "DevTools & CLIs", description: "All-in-one JS runtime, bundler & package manager.", url: "https://github.com/oven-sh/bun" },
  { name: "microsoft/TypeScript", category: "DevTools & CLIs", description: "Typed superset of JavaScript compiler & language server.", url: "https://github.com/microsoft/TypeScript" },
  { name: "biomejs/biome", category: "DevTools & CLIs", description: "Fast Rust formatter & linter for web projects.", url: "https://github.com/biomejs/biome" },
  { name: "vercel/turborepo", category: "DevTools & CLIs", description: "High-performance monorepo build system with caching.", url: "https://github.com/vercel/turborepo" },
  { name: "BurntSushi/ripgrep", category: "DevTools & CLIs", description: "Blazingly fast recursive regex search CLI in Rust.", url: "https://github.com/BurntSushi/ripgrep" },
  { name: "jesseduffield/lazygit", category: "DevTools & CLIs", description: "Terminal UI for Git workflows written in Go.", url: "https://github.com/jesseduffield/lazygit" },
  { name: "neovim/neovim", category: "DevTools & CLIs", description: "Hyperextensible Vim-based text editor with Lua.", url: "https://github.com/neovim/neovim" },
  { name: "ohmyzsh/ohmyzsh", category: "DevTools & CLIs", description: "Community-driven framework for Zsh configuration.", url: "https://github.com/ohmyzsh/ohmyzsh" },

  // 8. Testing & Quality (10)
  { name: "vitest-dev/vitest", category: "Testing & Quality", description: "Vite-native unit & component testing framework.", url: "https://github.com/vitest-dev/vitest" },
  { name: "microsoft/playwright", category: "Testing & Quality", description: "Reliable cross-browser end-to-end testing.", url: "https://github.com/microsoft/playwright" },
  { name: "cypress-io/cypress", category: "Testing & Quality", description: "Interactive browser E2E testing runner.", url: "https://github.com/cypress-io/cypress" },
  { name: "testing-library/react-testing-library", category: "Testing & Quality", description: "User-centric React DOM testing utilities.", url: "https://github.com/testing-library/react-testing-library" },
  { name: "jestjs/jest", category: "Testing & Quality", description: "Delightful JavaScript testing with snapshots & mocks.", url: "https://github.com/jestjs/jest" },
  { name: "eslint/eslint", category: "Testing & Quality", description: "Pluggable JavaScript & TypeScript AST linter.", url: "https://github.com/eslint/eslint" },
  { name: "prettier/prettier", category: "Testing & Quality", description: "Opinionated AST-based code formatter.", url: "https://github.com/prettier/prettier" },
  { name: "storybookjs/storybook", category: "Testing & Quality", description: "Isolated UI component workshop & visual testing.", url: "https://github.com/storybookjs/storybook" },
  { name: "mswjs/msw", category: "Testing & Quality", description: "API mocking via Service Workers for tests & dev.", url: "https://github.com/mswjs/msw" },
  { name: "grafana/k6", category: "Testing & Quality", description: "Modern load & performance testing tool in Go/JS.", url: "https://github.com/grafana/k6" },

  // 9. Security & Auth (10)
  { name: "better-auth/better-auth", category: "Security & Auth", description: "Comprehensive TypeScript authentication framework.", url: "https://github.com/better-auth/better-auth" },
  { name: "nextauthjs/next-auth", category: "Security & Auth", description: "Authentication for Next.js & web apps (Auth.js).", url: "https://github.com/nextauthjs/next-auth" },
  { name: "lucia-auth/lucia", category: "Security & Auth", description: "Simple session-based auth reference & library.", url: "https://github.com/lucia-auth/lucia" },
  { name: "keycloak/keycloak", category: "Security & Auth", description: "Open-source Identity and Access Management (SSO).", url: "https://github.com/keycloak/keycloak" },
  { name: "supertokens/supertokens-core", category: "Security & Auth", description: "Open-source alternative to Auth0 & Firebase Auth.", url: "https://github.com/supertokens/supertokens-core" },
  { name: "ory/hydra", category: "Security & Auth", description: "Hardened OAuth 2.0 and OpenID Connect server.", url: "https://github.com/ory/hydra" },
  { name: "hashicorp/vault", category: "Security & Auth", description: "Secrets management & encryption as a service.", url: "https://github.com/hashicorp/vault" },
  { name: "aquasecurity/trivy", category: "Security & Auth", description: "Vulnerability scanner for containers & dependencies.", url: "https://github.com/aquasecurity/trivy" },
  { name: "OWASP/CheatSheetSeries", category: "Security & Auth", description: "Concise application security best practices.", url: "https://github.com/OWASP/CheatSheetSeries" },
  { name: "zricethezav/gitleaks", category: "Security & Auth", description: "Detect hardcoded secrets & keys in Git repos.", url: "https://github.com/zricethezav/gitleaks" },

  // 10. Systems & Learning (10)
  { name: "torvalds/linux", category: "Systems & Learning", description: "Linux kernel source code — OS internals.", url: "https://github.com/torvalds/linux" },
  { name: "rust-lang/rust", category: "Systems & Learning", description: "Systems programming language with borrow checker.", url: "https://github.com/rust-lang/rust" },
  { name: "golang/go", category: "Systems & Learning", description: "Go compiler, runtime, scheduler & stdlib.", url: "https://github.com/golang/go" },
  { name: "nodejs/node", category: "Systems & Learning", description: "Node.js JavaScript runtime built on V8 & libuv.", url: "https://github.com/nodejs/node" },
  { name: "denoland/deno", category: "Systems & Learning", description: "Secure TypeScript/JS runtime built in Rust.", url: "https://github.com/denoland/deno" },
  { name: "codecrafters-io/build-your-own-x", category: "Systems & Learning", description: "Build Git, Redis, Docker & compilers from scratch.", url: "https://github.com/codecrafters-io/build-your-own-x" },
  { name: "donnemartin/system-design-primer", category: "Systems & Learning", description: "Learn how to design large-scale distributed systems.", url: "https://github.com/donnemartin/system-design-primer" },
  { name: "krahets/hello-algo", category: "Systems & Learning", description: "Animated, interactive data structures & algorithms guide.", url: "https://github.com/krahets/hello-algo" },
  { name: "iluwatar/java-design-patterns", category: "Systems & Learning", description: "Software design patterns implemented & explained.", url: "https://github.com/iluwatar/java-design-patterns" },
  { name: "public-apis/public-apis", category: "Systems & Learning", description: "Collective list of free APIs for building projects.", url: "https://github.com/public-apis/public-apis" },
];

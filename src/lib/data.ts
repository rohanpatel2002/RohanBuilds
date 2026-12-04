export interface Project {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  meta: string;
  content?: string;
  specs?: Record<string, string>;
  codeSnippet?: string;
  repoUrl?: string;
  productUrl?: string;
  outcomes?: string[];
  roles?: string[];
  problem?: string;
  solution?: string;
  architecture?: string[];
  stackLayers?: { layer: string; tech: string }[];
  highlights?: string[];
  /** Section title above highlights — defaults by outbound type if omitted. */
  highlightsTitle?: string;
  status?: string;
}

export const projects: Project[] = [
  {
    slug: "relay",
    name: "Relay",
    tag: "Self-hosted PaaS · Python · K8s",
    blurb:
      "A self-hosted PaaS control plane to build, deploy, and manage web services, background workers, and add-ons using Docker and Kubernetes — Git push to live URL, logs, and metrics.",
    meta: "Open source · FastAPI · React · Docker · K8s",
    repoUrl: "https://github.com/rohanpatel2002/Relay",
    roles: ["SWE / SDE", "DevOps", "Full-Stack"],
    status: "Open source · Docker Compose demo ready",
    highlightsTitle: "WHAT IT SHIPS",
    problem:
      "Teams want Railway/Render-style deploy UX without giving up control of the runtime. Glue scripts around Docker are brittle; full cluster platforms are heavy for demos and small orgs that still need builds, rollbacks, logs, and add-ons.",
    solution:
      "Relay is a developer-cloud control plane: JWT orgs and projects, Git or fixture sources, ARQ workers that build images and deploy to Docker or Kubernetes, live WebSocket logs, Docker-stats metrics, Postgres/Redis add-ons with URL injection, env vars, domains, team invites, webhooks, and rollback to a prior live revision.",
    outcomes: [
      "End-to-end deploy pipeline: enqueue → build → run → live URL",
      "Control plane vs data plane split — API/worker/DB vs customer containers",
      "One dashboard for services, add-ons, logs, metrics, team, and usage",
    ],
    highlights: [
      "Deploy modes: Docker, Kubernetes, or auto (prefer K8s, fall back to Docker)",
      "Live logs over WebSocket; CPU/memory/network metrics via Docker stats",
      "One-click Postgres/Redis add-ons with connection URLs injected on deploy",
      "GitHub push webhooks, in-app notifications, org billing/usage UI",
      "Revisions with one-click rollback to a previous live image",
    ],
    architecture: [
      "Dashboard (React + Vite) calls FastAPI over REST + WebSocket",
      "API creates Deployment rows and enqueues ARQ jobs on Redis",
      "Worker clones Git or copies fixture:// sources, docker builds, then runs or applies",
      "Runtime: Docker Engine locally or Kubernetes (kind) when configured",
      "API streams logs and metrics from the Docker socket / cluster",
    ],
    stackLayers: [
      { layer: "API", tech: "Python 3.12 · FastAPI · SQLAlchemy · JWT" },
      { layer: "Worker", tech: "ARQ · Redis" },
      { layer: "Core lib", tech: "packages/nexus_core" },
      { layer: "Dashboard", tech: "React · TypeScript · Vite" },
      { layer: "Data", tech: "PostgreSQL 16 · Redis 7" },
      { layer: "Runtime", tech: "Docker · optional Kubernetes (kind)" },
    ],
    specs: {
      Auth: "JWT · orgs · roles",
      Deploy: "Docker / K8s / auto",
      Jobs: "ARQ on Redis",
      Runtime: "docker compose up --build",
    },
    codeSnippet: `async def enqueue_deploy(deployment_id: str) -> None:\n\t# HTTP stays fast; builds run on the ARQ worker\n\tdeployment = await repo.get(deployment_id)\n\tdeployment.status = "queued"\n\tawait repo.save(deployment)\n\tawait arq.enqueue("deploy", deployment_id=deployment_id)`,
    content:
      "Relay is a self-hosted PaaS-style control plane: the dashboard and API you expect from platforms like Railway or Render, runnable locally with Docker so you can ship builds, deploys, logs, metrics, and add-ons end-to-end.",
  },
  {
    slug: "ironclad",
    name: "IronClad",
    tag: "Deployment Safety · Go",
    blurb:
      "A deployment gate that evaluates deploy intent using live dependencies, incident history, and semantic risk scoring — preventing risky pushes before they ship.",
    meta: "Apache 2.0 · Go · Python · TypeScript",
    repoUrl: "https://github.com/rohanpatel2002/IronClad",
    roles: ["SWE / SDE", "DevOps", "Systems"],
    status: "Open source · monorepo in active build",
    highlightsTitle: "WHAT IT CATCHES",
    problem:
      "Modern CI pipelines answer whether code compiles, tests pass, and lint is clean. They rarely ask whether a change is semantically dangerous for current production conditions — blast radius, reversibility, or historically bad deploy windows.",
    solution:
      "IRONCLAD sits in front of CI/CD promotion as a semantic deployment risk engine. For each candidate it maps affected services, correlates incident/deploy history, scores risk across blast radius, reversibility, and timing, then returns ALLOW, WARN, or BLOCK with a plain-English explanation and mitigation.",
    outcomes: [
      "Validates safety of deployment intent — not just correctness of code",
      "Scores blast radius, reversibility, and timing risk as first-class axes",
      "Emits ALLOW / WARN / BLOCK with actionable explanations for operators",
    ],
    highlights: [
      "Blast radius: how many downstream services and journeys are exposed if the change fails",
      "Reversibility: can the deploy be rolled back within an org-defined SLO (e.g. under 60 seconds)",
      "Timing risk: peak traffic, post-migration windows, thin on-call coverage",
      "Immutable decision explanations for audit and post-mortems",
    ],
    architecture: [
      "Ingest deploy request + diff metadata from CI/CD",
      "Classify change intent (functional, infra, migration, rollout)",
      "Resolve impact graph from changed components",
      "Score risk axes and consult historical failure grammar / incidents",
      "Emit decision + explanation; log outcome for learning",
    ],
    stackLayers: [
      { layer: "Gate + interceptors", tech: "Go" },
      { layer: "Topology / blast radius", tech: "Go" },
      { layer: "Semantic + scoring", tech: "Python" },
      { layer: "Dashboard", tech: "TypeScript + React" },
      { layer: "Data store", tech: "PostgreSQL" },
    ],
    specs: {
      License: "Apache 2.0",
      Decision: "ALLOW / WARN / BLOCK",
      Latency: "P95 goal < 2s",
      Layout: "Monorepo services + dashboard",
    },
    codeSnippet: `func (g *Gate) Evaluate(intent DeploymentIntent) (RiskScore, error) {\n\t// Fan-out check across incident history and live dependencies\n\tg.mu.RLock()\n\tdefer g.mu.RUnlock()\n\n\tscore := g.RiskModel.Calculate(intent)\n\tif score > g.Threshold {\n\t\treturn score, ErrHighRiskDeployment\n\t}\n\treturn score, nil\n}`,
    content:
      "IRONCLAD is a semantic production risk gate: it asks whether what the code is trying to do matches what the system can safely absorb right now. Traditional pipelines validate correctness; IRONCLAD validates deploy intent against dependency topology, incident history, and timing intelligence.",
  },
  {
    slug: "docentra",
    name: "Docentra",
    tag: "AI Document Assistant · Go",
    blurb:
      "AI-powered document assistant with semantic search using Go, pgvector, and fastembed for intelligent retrieval across private document libraries.",
    meta: "Open Source · Go · pgvector · Docker",
    repoUrl: "https://github.com/rohanpatel2002/Docentra",
    roles: ["AI Engineer", "Backend", "Full-Stack"],
    status: "Open source · Docker Compose ready",
    highlightsTitle: "WHAT IT ENABLES",
    problem:
      "Teams need meaning-based search over private TXT/PDF libraries without shipping documents into a third-party black box. Keyword search misses intent; managed RAG often means data leaving your boundary.",
    solution:
      "Docentra is a secure Go API for JWT-authenticated document upload, parsing, background embedding, and semantic search/query over Postgres with pgvector. A Python FastEmbed CLI produces embeddings; Docker Compose runs the full stack locally.",
    outcomes: [
      "JWT-authenticated APIs for document management and vector search",
      "Upload → extract → chunk → embed → store pipeline for TXT/PDF",
      "Similarity search via pgvector without outsourcing the corpus",
    ],
    highlights: [
      "POST /api/documents uploads a file and triggers async processing",
      "Python FastEmbed CLI with model BAAI/bge-small-en-v1.5",
      "POST /api/search and POST /api/query embed the query and rank chunks",
      "Health endpoint and Compose-first local development",
    ],
    architecture: [
      "Client hits Go API (Chi + GORM)",
      "API stores uploads and document metadata in Postgres",
      "Background processing extracts text, chunks it, and calls FastEmbed CLI",
      "Chunk embeddings land in document_chunks via pgvector",
      "Search/query embeds the question and runs similarity (`<=>`)",
    ],
    stackLayers: [
      { layer: "API", tech: "Go · Chi · GORM" },
      { layer: "Embeddings", tech: "Python · fastembed · bge-small-en-v1.5" },
      { layer: "Database", tech: "Postgres + pgvector" },
      { layer: "Runtime", tech: "Docker + Docker Compose" },
    ],
    specs: {
      Auth: "JWT",
      Search: "pgvector similarity",
      Formats: "TXT / PDF",
      Runtime: "Docker Compose",
    },
    codeSnippet: `func (s *Search) Query(text string) ([]Document, error) {\n\tvector, err := s.Embedder.Generate(text)\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\n\t// Cosine similarity search via pgvector\n\treturn s.DB.SearchVectors("embeddings", vector, 10)\n}`,
    content:
      "Docentra is a private-document semantic search stack: Go for auth and orchestration, FastEmbed for vectors, and Postgres/pgvector for retrieval. Built for RAG-style workflows where the library stays under your control.",
  },
  {
    slug: "tribunal",
    name: "Tribunal",
    tag: "AI Code Review · Go · Python · TS",
    blurb:
      "The missing code review layer — AI that reviews what the AI wrote. Detects AI-generated code in PRs, analyzes context blindness, and briefs human reviewers.",
    meta: "MIT · Go · Python · TypeScript",
    repoUrl: "https://github.com/rohanpatel2002/Tribunal",
    roles: ["AI Engineer", "Full-Stack", "Forward Deployed"],
    status: "Early development · beta targeted Q2 2026",
    highlightsTitle: "WHAT IT CATCHES",
    problem:
      "AI tools write syntactically impressive code that is often semantically dangerous — migrations that ignore table scale, retries against non-idempotent APIs, config flips with wide blast radius. Linters catch syntax; they miss operational context. Human senior review does not scale with Copilot volume.",
    solution:
      "TRIBUNAL acts as an automated senior engineer in CI: DETECT AI authorship, ANALYZE context blindness against topology/incidents/runbooks, BRIEF the human reviewer so review time drops from roughly 30 minutes to about 30 seconds per change with full operational context.",
    outcomes: [
      "Three-phase pipeline: detect → analyze → brief",
      "Flags scale, idempotency, cascade, incident-pattern, and race-condition blindness",
      "Posts human-readable briefings into the PR review flow",
    ],
    highlights: [
      "Scale blindness — e.g. migrations on multi-billion-row tables with zero-downtime constraints",
      "Idempotency blindness — retries against non-idempotent payment/API calls",
      "Cascade blindness — config/flag changes spanning dozens of services",
      "Incident pattern blindness — repeating known failure modes",
      "Dependency and race-condition blindness in shared libraries and concurrent code",
    ],
    architecture: [
      "PR event from GitHub / GitLab / Gitea",
      "Go interceptor: webhook, changed files, 3-signal AI authorship detection",
      "Go context graph: topology, incidents, dependencies",
      "PostgreSQL context layer for persistent correlations",
      "Python semantic analyzer (Claude) + briefing generator",
      "TypeScript PR overlay: check runs, annotations, risk heatmap",
    ],
    stackLayers: [
      { layer: "PR interceptor / detector", tech: "Go 1.21+" },
      { layer: "Context graph", tech: "Go" },
      { layer: "Semantic analyzer", tech: "Python 3.11+ · Claude API" },
      { layer: "PR UI overlay", tech: "TypeScript + React" },
      { layer: "Data layer", tech: "PostgreSQL 15+" },
    ],
    specs: {
      License: "MIT",
      Detect: "~2ms / file (Go)",
      Analyze: "~5s high-risk section",
      Runtime: "Docker Compose",
    },
    codeSnippet: `async function analyzePR(diff: string) {\n\tconst analysis = await tribunal.analyze(diff);\n\t\n\tif (analysis.isAiGenerated && analysis.riskFactor > 0.7) {\n\t\tawait github.postComment(analysis.brief);\n\t}\n}`,
    content:
      "TRIBUNAL fills the gap between perfect syntax and catastrophic semantics. It specializes in what AI-generated diffs did not know — service scale, incident history, dependency blast radius — and briefs humans so review capacity can keep up with AI authorship.",
  },
  {
    slug: "hired-by-algorithm",
    name: "Hired by an Algorithm",
    tag: "Book · 2025",
    blurb:
      "A self-published guide on perfecting your resume — covering achievements, experience, and the mechanics of modern algorithmic hiring.",
    meta: "Self-published · Jun 2025",
    productUrl: "https://www.amazon.in/Hired-Algorithm-Rohan-Patel-ebook/dp/B0FG3DSQ7W",
    roles: ["Systems Thinking", "Research", "Writing"],
    status: "Published",
    highlightsTitle: "WHAT IT TEACHES",
    problem:
      "Applicants write for humans. Hiring funnels first parse resumes with ATS and ranking systems that flatten layout, map section headers to taxonomies, and weigh proximity of verbs to metrics.",
    solution:
      "Hired by an Algorithm turns parser behavior into concrete document contracts: context density, canonical section schemas, and optical stream flattening — so resumes survive the algorithmic gate without sacrificing clarity.",
    outcomes: [
      "Distills ATS and hiring-algorithm behavior into actionable writing rules",
      "Informed by research across 60+ document parsers",
      "Published as a system-centric guide for modern job search",
    ],
    highlights: [
      "Context density — action verbs coupled with absolute metrics",
      "Canonical headers that map to standard taxonomy nodes",
      "Single-column flow that survives OCR / stream flattening",
    ],
    architecture: [
      "Study how parsers extract and score resume text",
      "Encode rules as document engineering contracts",
      "Publish actionable guidance for applicants and builders",
    ],
    stackLayers: [
      { layer: "Research", tech: "60+ document parsers" },
      { layer: "Format", tech: "System-centric writing" },
      { layer: "Distribution", tech: "Amazon Kindle" },
    ],
    specs: {
      Topic: "ATS Optimization",
      Research: "60+ Document Parsers",
      Format: "Ebook",
      Status: "Published",
    },
    codeSnippet: `// Rule: Optical Stream Flattening\nfunc Normalize(layout Node) string {\n\tif layout.IsMultiColumn() {\n\t\treturn Flatten(layout)\n\t}\n\treturn layout.Text()\n}`,
    content:
      "Hired by an Algorithm is a field guide to how applicant tracking systems and hiring algorithms actually parse resumes. It turns parser quirks into engineering-style contracts.",
  },
];

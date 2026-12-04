export interface ResumeBlock {
  label?: string;
  points: string[];
}

export interface ResumeRole {
  role: string;
  org: string;
  period: string;
  location?: string;
  blocks: ResumeBlock[];
}

export interface ResumeProject {
  name: string;
  slug?: string;
  points: string[];
}

export const resume = {
  location: "Vadodara, Gujarat, India (open to remote)",
  phone: "+91 63532 23860",
  summary:
    "Software engineer specializing in AI systems and full stack development, with 2+ years of full-time experience, plus freelance and research work, building multi-tenant APIs, GraphQL services, React and React Native clients, and production RAG applications in Go, Python and TypeScript. Shipped three production platforms at Praalak Tech Solutions and end-to-end products for freelance clients, on PostgreSQL and Google Cloud with JWT/OAuth, RBAC and CI/CD. Author of two peer-reviewed machine learning papers.",
  skills: [
    {
      group: "AI & LLM Engineering",
      items: [
        "RAG pipelines",
        "LangChain",
        "LangGraph",
        "Agentic workflows",
        "Tool calling",
        "Vector embeddings",
        "Semantic search (pgvector)",
        "Gemini API",
        "OpenAI API",
        "FastEmbed",
        "Prompt engineering",
        "LLM evaluation",
        "Voice assistants",
      ],
    },
    {
      group: "Model Fine-Tuning & ML",
      items: [
        "LoRA",
        "QLoRA",
        "PEFT",
        "Supervised fine-tuning",
        "Hugging Face Transformers",
        "PyTorch",
        "scikit-learn",
        "NumPy",
        "Matplotlib",
        "Data pipelines",
        "Predictive modeling",
      ],
    },
    {
      group: "Languages",
      items: ["Go", "Python", "TypeScript", "JavaScript (ES6+)", "Bash"],
    },
    {
      group: "Frontend & Mobile",
      items: [
        "React",
        "React Native",
        "Expo",
        "TanStack Start",
        "Ant Design",
        "Tailwind CSS",
        "Offline-first & multilingual apps",
      ],
    },
    {
      group: "Backend & APIs",
      items: [
        "Go (Fiber, Chi, GORM)",
        "Python (FastAPI, Flask, Django REST Framework)",
        "Node.js",
        "Deno",
        "REST",
        "GraphQL",
        "Hasura",
        "Microservices",
        "Serverless Edge Functions",
        "JWT",
        "OAuth",
        "RBAC",
      ],
    },
    {
      group: "Databases",
      items: [
        "SQL",
        "PostgreSQL (RLS, multi-tenant, indexing)",
        "Qdrant",
        "pgvector",
        "Redis",
        "MongoDB",
        "Supabase",
      ],
    },
    {
      group: "Cloud & DevOps",
      items: [
        "Google Cloud Platform",
        "Docker",
        "Terraform",
        "GitHub Actions (CI/CD)",
        "Vercel",
        "Railway",
        "Git",
      ],
    },
    {
      group: "Engineering Practices",
      items: [
        "System design",
        "Distributed systems",
        "Multi-tenant architecture",
        "API design",
        "Go test",
        "Vitest",
        "Playwright",
        "Code review",
      ],
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      org: "Praalak Tech Solutions",
      period: "Jul 2025 — Present",
      location: "Vadodara, India · Hybrid",
      blocks: [
        {
          label: "Core Engineering",
          points: [
            "Delivered three production platforms spanning an AI chat product (Coach Sophia) and Go-based compliance and traceability systems (ROA, TTPro), owning work from backend and data design to the React and React Native clients.",
            "Built reusable backend services, authentication and authorization, and CI/CD pipelines shared across the three platforms, including multi-tenant PostgreSQL patterns (Node.js, Deno, Supabase RLS).",
            "Reviewed code, wrote unit tests (Go test, Vitest) and fixed production bugs to keep releases stable.",
          ],
        },
        {
          label: "Coach Sophia — AI coaching platform",
          points: [
            "Built the multi-tenant backend and enforced tenant data isolation with Row-Level Security, authentication and authorization across serverless Edge Functions.",
            "Shipped production RAG pipelines with LangChain, LangGraph and vector embeddings that power a context-aware AI chat.",
            "Delivered the React and React Native clients (chat, document upload, real-time workflows) to production on web and mobile.",
          ],
        },
        {
          label: "Regenerative Organic Alliance — traceability & compliance",
          points: [
            "Designed a Go compliance engine that enforces certificate business rules and validates shipment dates against scope-certificate windows across multi-certificate, multi-site cases.",
            "Extended the GraphQL/Hasura layer to serve the validation engine and built a React/Ant Design interface that shows validation errors in real time.",
            "Wrote unit tests (Go test, Vitest) and released the platform to production.",
          ],
        },
        {
          label: "TTPro — enterprise traceability platform",
          points: [
            "Reused the ROA architecture to ship new certificate-validation features, fix production bugs and extend backend validation logic.",
          ],
        },
      ],
    },
    {
      role: "Software Engineer Intern",
      org: "Physical Research Laboratory",
      period: "Jan 2026 — Jun 2026",
      location: "Ahmedabad, India · On-site",
      blocks: [
        {
          points: [
            "Built an end-to-end Python data pipeline and a PyQt6/Matplotlib desktop application for astronomical polarization-camera telemetry, with visualization comparable to SAOImage DS9.",
            "Vectorized the NumPy calibration engine that computes full Stokes-parameter maps.",
            "Removed rendering bottlenecks with parallel QThread computation, bringing frame updates to near real time.",
          ],
        },
      ],
    },
  ] satisfies ResumeRole[],
  freelance: [
    {
      role: "Freelance Software Engineer",
      org: "ClimaGrowth — AgTech advisory platform",
      period: "climagrowth.in",
      blocks: [
        {
          points: [
            "Designed and built a Go/Fiber API gateway with Redis caching and PostgreSQL/Supabase, integrating Open-Meteo, NASA FIRMS and Agmarknet data.",
            "Built an offline-first, multilingual (Gujarati and Hindi) React Native app that gives farmers field-level crop advisory.",
            "Implemented ClimaVOICE, a Gemini-powered RAG voice assistant, and deployed the full stack (React/TanStack Start site, backend and mobile app) on Vercel.",
          ],
        },
      ],
    },
    {
      role: "Freelance Software Engineer",
      org: "Florida Olive Oil — e-commerce platform",
      period: "floridaoliveoil.com",
      blocks: [
        {
          points: [
            "Delivered a production Shopify storefront (catalog, collections, checkout and custom theme) for a Florida specialty foods retailer.",
          ],
        },
      ],
    },
  ] satisfies ResumeRole[],
  projects: [
    {
      name: "Docentra",
      slug: "docentra",
      points: [
        "Built a JWT-authenticated document search API with role-based access control over private document libraries.",
        "Containerized a FastEmbed embedding pipeline with pgvector similarity search for reproducible deployment.",
      ],
    },
    {
      name: "Tribunal",
      slug: "tribunal",
      points: [
        "Built an AI-assisted code review platform that analyzes pull requests semantically to detect AI-generated changes.",
        "Added architecture-risk detection with service-topology awareness to surface cross-service risk before merge.",
      ],
    },
    {
      name: "IronClad",
      slug: "ironclad",
      points: [
        "Built a deployment-intelligence gate that scores release blast radius from a dependency graph.",
        "Added rollback-safety scoring to flag high-risk production deployments before release.",
      ],
    },
  ] satisfies ResumeProject[],
  publications: [
    {
      title: "Obesity Level Prediction Using Machine Learning",
      venue: "ICICT 2025",
      detail: "Peer-reviewed paper predicting obesity levels from lifestyle and health data.",
    },
    {
      title: "Predictive Analysis of Apple Stock Market Trends",
      venue: "SmartCom 2025",
      detail: "Peer-reviewed ML framework forecasting stock trends from financial indicators.",
    },
  ],
  education: {
    degree: "B.Tech, Computer Science and Engineering",
    school: "CHARUSAT",
  },
};

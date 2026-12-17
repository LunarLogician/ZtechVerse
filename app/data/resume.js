export const PROFILE = {
  name: "Muhammad Zubair",
  handle: "ZUBIFIED",
  role: "AI, Security & Backend Engineer",
  location: "Islamabad, Pakistan",
  timezone: "Asia/Karachi",
  email: "zzubairahmed402@gmail.com",
  phone: "+92 312 3232695",
  agency: {
    name: "ZLab Services",
    url: "https://zlabservices.site",
  },
  links: {
    github: "https://github.com/LunarLogician",
    linkedin: "https://www.linkedin.com/in/muhammad-zubair-2130b2244/",
    resume: "/Muhammad_Zubair_Resume.pdf",
    agency: "https://zlabservices.site",
    consultation: "/freelance",
  },
  focus: ["AI / ML", "Security", "Cloud & Networking"],
  summary:
    "Software engineer working where AI, security and backend systems meet. Certified Ethical Hacker with 2 years of production experience across FastAPI, Node.js, Spring Boot, Kafka, Docker and AWS.",
};

// To add media: drop a file in public/media/ and set `image: "/media/<file>.png"`
// (or `video: "/media/<file>.mp4"`) on the project below.
// `links.live: null` hides the live link; GitHub links that only point to the
// profile are not shown as "Source".
export const PROJECTS = [
  {
    id: "tme-insight",
    title: "TME-Insight",
    image: "/media/tme-insight.jpg",
    subtitle: "AI decision support for pathologists",
    year: "2025–26",
    focus: ["AI / ML", "Security"],
    status: "Final Year Project · Team of 2",
    summary:
      "Helps pathologists analyse H&E biopsy images: it finds and classifies every cell nucleus, then labels the tumour microenvironment as HOT, EXCLUDED or COLD from measured cell-to-cell distances. It assists the pathologist and never diagnoses on its own.",
    highlights: [
      "Multi-head TorchScript nuclei model with HoVer-map post-processing, marker-controlled watershed and a 132-dimensional descriptor per nucleus.",
      "Built to know when it's unsure: temperature-scaled calibration, three abstention gates (confidence, entropy, top-2 margin) and a required pathologist confirmation before spatial analysis.",
      "PanNuke Fold 3: 90.9% F1 on neoplastic cells, Dice 0.84, bPQ 0.65. Around 0.9 s per 1024×1024 image on GPU.",
      "FastAPI + Redis/RQ backend, Supabase PostgreSQL with Row-Level Security per clinician, JWT auth, SHA-256 provenance and a Flutter client.",
    ],
    tech: ["PyTorch", "TorchScript", "FastAPI", "Redis / RQ", "PostgreSQL RLS", "Flutter"],
    links: {
      github: "https://github.com/LunarLogician",
      live: null,
    },
  },
  {
    id: "strata",
    title: "Strata",
    image: "/media/strata.jpg",
    subtitle: "Self-hosted PaaS with an AI Release Guardian",
    year: "2026",
    focus: ["Cloud & Networking", "Security", "AI / ML"],
    status: "Deployed on AWS EC2 · Team of 4",
    summary:
      "A self-hosted alternative to Vercel or Railway. Point it at a Git repo and it detects the framework, builds a Docker image, runs it in a resource-capped container and serves it through Nginx. Its Release Guardian stops a bad release from ever taking a working app offline.",
    highlights: [
      "Release Guardian: checks host RAM and disk before building, blocks repos that commit .env files or mount the Docker socket, health-probes each new container and rolls back automatically with zero downtime.",
      "AI root-cause diagnosis (DeepSeek) on failed builds and crashes. In testing it pinpointed a missing DATABASE_URL at 95% confidence.",
      "Runs on AWS EC2 behind an Nginx reverse proxy with PM2 and a locked-down security group. Internal services bind to localhost only, and each app is capped at 512 MB RAM / 1 CPU.",
    ],
    tech: ["Node.js", "TypeScript", "Docker", "Redis / BullMQ", "PostgreSQL", "Nginx", "AWS EC2", "React"],
    links: {
      github: "https://github.com/LunarLogician/Strata",
      live: null,
    },
  },
  {
    id: "rag-esg-platform",
    title: "RAG Document Q&A & ESG Platform",
    image: "/media/rag-esg-platform.jpg",
    subtitle: "Client project",
    year: "2025",
    focus: ["AI / ML"],
    status: "Client project · Deployed on Render",
    summary:
      "An AI platform for asking questions about long documents and scoring them on ESG (environmental, social, governance) criteria, built end to end as the full-stack engineer.",
    highlights: [
      "Migrated two Flask services to FastAPI and merged them with an existing service, cutting system complexity by 66%.",
      "Integrated ClimateBERT and FinBERT with document-aware RAG chat and streaming responses.",
      "Secure file handling, PDF report generation, input validation and structured logging for production.",
    ],
    tech: ["Python", "FastAPI", "RAG", "ClimateBERT", "FinBERT"],
    links: {
      github: "https://github.com/LunarLogician",
      live: null,
    },
  },
  {
    id: "everlearn-ai",
    title: "EverlearnAI",
    video: "/media/everlearn-ai.mp4",
    subtitle: "AI study & assessment SaaS",
    year: "2025",
    focus: ["AI / ML"],
    status: "Live product · 4.9★ from early users",
    summary:
      "A live subscription product that turns study material into AI-generated assessments and study plans, with real paying users.",
    highlights: [
      "Built the whole backend: REST APIs, JWT authentication and Claude AI integration.",
      "Lemon Squeezy webhook billing covering the full subscription lifecycle.",
      "Containerised with Docker and deployed on Railway with MongoDB Atlas.",
    ],
    tech: ["Node.js", "Claude API", "JWT", "Docker", "MongoDB"],
    links: {
      github: "https://github.com/LunarLogician",
      live: "https://everlearnai.live",
    },
  },
  {
    id: "devpost-ai",
    title: "DevPost AI",
    video: "/media/devpost-ai.mp4",
    subtitle: "LinkedIn content engine",
    year: "2025",
    focus: ["AI / ML"],
    status: "Live product",
    summary:
      "A production tool that generates and publishes LinkedIn content for an active user base.",
    highlights: [
      "OAuth 2.0 flow for LinkedIn with secure token storage and refresh logic.",
      "Subscription billing webhooks handling upgrades and cancellations.",
    ],
    tech: ["Next.js", "OpenAI API", "OAuth 2.0", "Lemon Squeezy"],
    links: {
      github: "https://github.com/LunarLogician",
      live: "https://devpostfe.vercel.app",
    },
  },
  {
    id: "bu-buddy",
    title: "BU Buddy",
    video: "/media/bu-buddy.mp4",
    subtitle: "Companion app for Bahria University students",
    year: "2024",
    focus: ["Backend"],
    status: "Live product",
    summary:
      "Gives students their schedules, attendance and results in 2.3 seconds instead of the 5 minutes the official portal takes.",
    highlights: [
      "Custom scraping layer using WebView + JavaScript injection, since the portal has no public API.",
      "Firestore queries optimised for many concurrent student reads.",
    ],
    tech: ["Firebase", "Firestore", "Flutter", "JavaScript"],
    links: {
      github: "https://github.com/LunarLogician",
      live: "https://bubuddy.site",
    },
  },
];

export const EXPERIENCE = [
  {
    period: "Jun — Aug 2025",
    role: "Backend Developer",
    company: "VaultsPay",
    location: "Remote · Dubai, UAE",
    highlights: [
      "Built Spring Boot REST APIs for a fintech platform.",
      "Implemented a Kafka event-driven architecture for the platform's backend services.",
      "Refactored code to reduce API response times under production load.",
    ],
    tech: ["Spring Boot", "Java", "Kafka", "PostgreSQL", "Docker"],
  },
  {
    period: "Aug — Dec 2024",
    role: "Node.js Developer (Contract)",
    company: "CodeCrafters",
    location: "Remote",
    highlights: [
      "Built REST APIs with Node.js/Express and MongoDB, keeping 90%+ test coverage through PR reviews.",
      "Mentored 3 junior developers on Node.js best practices.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Docker", "GitHub Actions"],
  },
  {
    period: "Mar — Aug 2024",
    role: "Full Stack Developer",
    company: "QuantaByte",
    location: "Pakistan",
    highlights: [
      "Built REST APIs with Node.js/Express and optimised database queries from 1.2s to 350ms.",
      "Managed CI/CD pipelines with GitHub Actions.",
    ],
    tech: ["Node.js", "Express.js", "React", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    period: "Current",
    role: "Founder",
    company: "ZLab Services",
    location: "Islamabad, Pakistan",
    url: "https://zlabservices.site",
    highlights: [
      "Deliver AI and software solutions for clients, including RAG platforms and production SaaS backends.",
    ],
    tech: ["FastAPI", "Next.js", "RAG / LLMs", "PostgreSQL"],
  },
];

export const EDUCATION = {
  institution: "Bahria University Islamabad",
  degree: "BS Computer Science",
  period: "Sep 2022 — Jan 2027 (expected)",
  coursework: [
    "Information Security",
    "Computer Networks",
    "Virtual Systems & Services",
    "Database Systems",
    "Data Structures & Algorithms",
  ],
  fyp: "TME-Insight: Pathologist-Assisted H&E Nuclei and Spatial Tumor Microenvironment Decision Support (Supervisor: Sir Abdur Rehman; Team of 2)",
};

export const SKILLS = [
  {
    group: "AI / ML",
    proof: ["TME-Insight", "RAG · ESG", "EverlearnAI"],
    items: [
      "PyTorch & TorchScript",
      "Model calibration & abstention",
      "RAG",
      "Claude & OpenAI APIs",
      "HuggingFace (ClimateBERT, FinBERT)",
    ],
  },
  {
    group: "Security",
    proof: ["CEH", "Strata", "TME-Insight"],
    items: [
      "Certified Ethical Hacker (CEH)",
      "API security",
      "OAuth 2.0 & JWT",
      "PostgreSQL Row-Level Security",
      "Container hardening",
      "Secrets handling",
    ],
  },
  {
    group: "Cloud & Networking",
    proof: ["Strata", "VaultsPay", "EverlearnAI"],
    items: [
      "AWS EC2 & security groups",
      "Nginx reverse proxy",
      "Docker & resource limits",
      "PM2",
      "Linux server administration",
      "TCP/IP fundamentals",
    ],
  },
  {
    group: "Backend",
    items: [
      "FastAPI",
      "Node.js / Express",
      "Spring Boot",
      "Kafka",
      "Redis (RQ, BullMQ)",
      "REST & GraphQL",
      "Lemon Squeezy & Safepay billing",
    ],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "Firebase", "MySQL", "Redis"],
  },
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "Dart"],
  },
  {
    group: "Frontend & Mobile",
    items: ["React", "Next.js", "Flutter"],
  },
];

export const ACHIEVEMENTS = [
  { title: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", metric: "Certified" },
  { title: "VS Code Marketplace", issuer: "Published extensions", metric: "10,000+ installs" },
  { title: "ZUBIFIED on Instagram", issuer: "Engineering content", metric: "1M+ views" },
  { title: "Open source", issuer: "GitHub", metric: "Published packages" },
];

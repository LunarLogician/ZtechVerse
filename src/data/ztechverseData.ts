export type FocusFilter = 'All' | 'AI / ML' | 'Security' | 'Cloud & Networking' | 'Backend';

export const FOCUS_FILTERS: FocusFilter[] = [
  'All',
  'AI / ML',
  'Security',
  'Cloud & Networking',
  'Backend',
];

export const FOCUS_ACCENTS: Record<
  FocusFilter,
  { hex: string; rgb: [number, number, number]; tagline: string }
> = {
  All: {
    hex: '#FF4D1C',
    rgb: [1.0, 0.302, 0.11],
    tagline: 'AI, SECURITY & CLOUD BACKEND ARCHITECTURE // CEH CERTIFIED',
  },
  'AI / ML': {
    hex: '#FF5A1F',
    rgb: [1.0, 0.353, 0.122],
    tagline: 'CLINICAL VISION, ABSTENTION CALIBRATION & PRODUCTION RAG SYSTEMS',
  },
  Security: {
    hex: '#D4FF33',
    rgb: [0.831, 1.0, 0.2],
    tagline: 'CERTIFIED ETHICAL HACKER (CEH) // ZERO-TRUST RLS & CONTAINER HARDENING',
  },
  'Cloud & Networking': {
    hex: '#EBA84A',
    rgb: [0.922, 0.659, 0.29],
    tagline: 'SELF-HOSTED PAAS, AWS EC2, NGINX REVERSE PROXY & ZERO-DOWNTIME ROLLBACK',
  },
  Backend: {
    hex: '#F29F67',
    rgb: [0.949, 0.624, 0.404],
    tagline: 'FASTAPI, NODE.JS, SPRING BOOT MICROSERVICES & KAFKA EVENT STREAMING',
  },
};

export const PROFILE = {
  brand: 'ZTECHVERSE®',
  name: 'Muhammad Zubair',
  handle: 'ZUBIFIED',
  role: 'AI, Security & Backend Engineer',
  location: 'Islamabad, Pakistan',
  availability: 'Remote & On-site · Open to Roles & Client Commissions',
  timezone: 'Asia/Karachi',
  portrait: '/8.jpeg',
  email: 'zzubairahmed402@gmail.com',
  phone: '+92 312 3232695',
  agency: {
    name: 'ZLab Services',
    url: 'https://zlabservices.site',
  },
  links: {
    github: 'https://github.com/LunarLogician',
    linkedin: 'https://www.linkedin.com/in/muhammad-zubair-2130b2244/',
    resume: '/Muhammad_Zubair_Resume.pdf',
    agency: 'https://zlabservices.site',
    upwork: 'https://www.upwork.com/freelancers/zubairm35',
    fiverr: 'https://www.fiverr.com/s/GzrYaEa',
  },
  focus: ['AI / ML', 'Security', 'Cloud & Networking'],
  summary:
    'Software engineer working where AI, security and backend systems meet. Certified Ethical Hacker with 2+ years of production experience across FastAPI, Node.js, Spring Boot, Kafka, Docker and AWS.',
  heroThesis:
    'I engineer systems where AI, security, and cloud networking intersect — clinical vision models that know when to abstain, self-hosted PaaS pipelines on AWS EC2 with zero-downtime rollback, and Kafka-backed fintech APIs.',
  stats: [
    { label: 'SHIPPED PROJECTS', value: '17+' },
    { label: 'PRODUCTION EXP', value: '2+ Yrs' },
    { label: 'VS CODE INSTALLS', value: '10,000+' },
    { label: 'ZUBIFIED REACH', value: '1M+ Views' },
  ],
};

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  image?: string;
  video?: string;
  subtitle: string;
  year: string;
  focus: string[];
  status: string;
  summary: string;
  highlights: string[];
  tech: string[];
  hasSimulator?: boolean;
  links: {
    github: string;
    live: string | null;
  };
}

export const PROJECTS: FlagshipProject[] = [
  {
    id: 'tme-insight',
    index: 'CASE // 01',
    title: 'TME-Insight',
    image: '/media/tme-insight.jpg',
    subtitle: 'AI decision support for pathologists',
    year: '2025–26',
    focus: ['AI / ML', 'Security'],
    status: 'Final Year Project · Team of 2',
    summary:
      'Helps pathologists analyse H&E biopsy images: it finds and classifies every cell nucleus, then labels the tumour microenvironment as HOT, EXCLUDED or COLD from measured cell-to-cell distances. It assists the pathologist and never diagnoses on its own.',
    highlights: [
      'Multi-head TorchScript nuclei model with HoVer-map post-processing, marker-controlled watershed and a 132-dimensional descriptor per nucleus.',
      "Built to know when it's unsure: temperature-scaled calibration, three abstention gates (confidence, entropy, top-2 margin) and a required pathologist confirmation before spatial analysis.",
      'PanNuke Fold 3: 90.9% F1 on neoplastic cells, Dice 0.84, bPQ 0.65. Around 0.9 s per 1024×1024 image on GPU.',
      'FastAPI + Redis/RQ backend, Supabase PostgreSQL with Row-Level Security per clinician, JWT auth, SHA-256 provenance and a Flutter client.',
    ],
    tech: ['PyTorch', 'TorchScript', 'FastAPI', 'Redis / RQ', 'PostgreSQL RLS', 'Flutter'],
    hasSimulator: true,
    links: {
      github: 'https://github.com/LunarLogician',
      live: null,
    },
  },
  {
    id: 'strata',
    index: 'CASE // 02',
    title: 'Strata',
    image: '/media/strata.jpg',
    subtitle: 'Self-hosted PaaS with an AI Release Guardian',
    year: '2026',
    focus: ['Cloud & Networking', 'Security', 'AI / ML'],
    status: 'Deployed on AWS EC2 · Team of 4',
    summary:
      'A self-hosted alternative to Vercel or Railway. Point it at a Git repo and it detects the framework, builds a Docker image, runs it in a resource-capped container and serves it through Nginx. Its Release Guardian stops a bad release from ever taking a working app offline.',
    highlights: [
      'Release Guardian: checks host RAM and disk before building, blocks repos that commit .env files or mount the Docker socket, health-probes each new container and rolls back automatically with zero downtime.',
      'AI root-cause diagnosis (DeepSeek) on failed builds and crashes. In testing it pinpointed a missing DATABASE_URL at 95% confidence.',
      'Runs on AWS EC2 behind an Nginx reverse proxy with PM2 and a locked-down security group. Internal services bind to localhost only, and each app is capped at 512 MB RAM / 1 CPU.',
    ],
    tech: [
      'Node.js',
      'TypeScript',
      'Docker',
      'Redis / BullMQ',
      'PostgreSQL',
      'Nginx',
      'AWS EC2',
      'React',
    ],
    hasSimulator: true,
    links: {
      github: 'https://github.com/LunarLogician/Strata',
      live: null,
    },
  },
  {
    id: 'rag-esg-platform',
    index: 'CASE // 03',
    title: 'RAG Document Q&A & ESG Platform',
    image: '/media/rag-esg-platform.jpg',
    subtitle: 'Client project · Enterprise ESG Intelligence',
    year: '2025',
    focus: ['AI / ML', 'Backend'],
    status: 'Client project · Deployed on Render',
    summary:
      'An AI platform for asking questions about long documents and scoring them on ESG (environmental, social, governance) criteria, built end to end as the full-stack engineer.',
    highlights: [
      'Migrated two Flask services to FastAPI and merged them with an existing service, cutting system complexity by 66%.',
      'Integrated ClimateBERT and FinBERT with document-aware RAG chat and streaming responses.',
      'Secure file handling, PDF report generation, input validation and structured logging for production.',
    ],
    tech: ['Python', 'FastAPI', 'RAG', 'ClimateBERT', 'FinBERT'],
    hasSimulator: true,
    links: {
      github: 'https://github.com/LunarLogician',
      live: null,
    },
  },
  {
    id: 'everlearn-ai',
    index: 'CASE // 04',
    title: 'EverlearnAI',
    video: '/media/everlearn-ai.mp4',
    subtitle: 'AI study & assessment SaaS',
    year: '2025',
    focus: ['AI / ML', 'Backend'],
    status: 'Live product · 4.9★ from early users',
    summary:
      'A live subscription product that turns study material into AI-generated assessments and study plans, with real paying users.',
    highlights: [
      'Built the whole backend: REST APIs, JWT authentication and Claude AI integration.',
      'Lemon Squeezy webhook billing covering the full subscription lifecycle.',
      'Containerised with Docker and deployed on Railway with MongoDB Atlas.',
    ],
    tech: ['Node.js', 'Claude API', 'JWT', 'Docker', 'MongoDB', 'Lemon Squeezy'],
    links: {
      github: 'https://github.com/LunarLogician',
      live: 'https://everlearnai.live',
    },
  },
  {
    id: 'devpost-ai',
    index: 'CASE // 05',
    title: 'DevPost AI',
    video: '/media/devpost-ai.mp4',
    subtitle: 'LinkedIn content engine',
    year: '2025',
    focus: ['AI / ML', 'Security'],
    status: 'Live product',
    summary:
      'A production tool that generates and publishes LinkedIn content for an active user base.',
    highlights: [
      'OAuth 2.0 flow for LinkedIn with secure token storage and refresh logic.',
      'Subscription billing webhooks handling upgrades and cancellations.',
    ],
    tech: ['Next.js', 'OpenAI API', 'OAuth 2.0', 'Lemon Squeezy'],
    links: {
      github: 'https://github.com/LunarLogician',
      live: 'https://devpostfe.vercel.app',
    },
  },
  {
    id: 'bu-buddy',
    index: 'CASE // 06',
    title: 'BU Buddy',
    video: '/media/bu-buddy.mp4',
    subtitle: 'Companion app for Bahria University students',
    year: '2024',
    focus: ['Backend'],
    status: 'Live product · 2.3s load vs 5m portal',
    summary:
      'Gives students their schedules, attendance and results in 2.3 seconds instead of the 5 minutes the official portal takes.',
    highlights: [
      'Custom scraping layer using WebView + JavaScript injection, since the portal has no public API.',
      'Firestore queries optimised for many concurrent student reads.',
    ],
    tech: ['Firebase', 'Firestore', 'Flutter', 'JavaScript'],
    links: {
      github: 'https://github.com/LunarLogician',
      live: 'https://bubuddy.site',
    },
  },
];

export const SECURITY_CONTROLS: Record<string, string[]> = {
  'tme-insight': [
    'JWT RBAC + Supabase PostgreSQL RLS (per-clinician isolation)',
    'SHA-256 provenance hashing of source slides & TorchScript artifacts',
    'Offline local inference — zero cloud biopsy transmission',
    '3-gate abstention + mandatory pathologist confirmation',
  ],
  strata: [
    '512 MB RAM / 1 CPU cgroup caps per deployed container',
    'PostgreSQL, Redis, Express & user containers bound to 127.0.0.1 only',
    'Pre-build Security Inspector blocks committed .env & docker.sock mounts',
    'Unprivileged Nginx (www-data) + masked GitHub OAuth tokens in logs',
  ],
  'rag-esg-platform': [
    'Consolidated 2 Flask services into FastAPI (−66% attack surface & complexity)',
    'Strict file-type validation, sanitized ingestion & structured audit logging',
  ],
  'everlearn-ai': [
    'Signed Lemon Squeezy webhook verification for subscription lifecycle',
    'JWT authentication + containerized Railway / MongoDB Atlas deployment',
  ],
  'devpost-ai': [
    'OAuth 2.0 LinkedIn token storage & automated refresh rotation',
    'Verified subscription billing webhooks (upgrades & cancellations)',
  ],
  'bu-buddy': [
    'Session-isolated WebView + JS injection without storing raw credentials',
    'Scoped Firestore read rules optimized for concurrent campus queries',
  ],
};

export interface ArchiveProject {
  code: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    code: 'ARC-01',
    title: 'SigCoin Mining Web Application',
    category: 'Web3 / Full-Stack',
    description:
      'Virtual coin mining simulator with real-time session progress tracking, ad-reward economy (1 SigCoin = $0.50), JWT auth, and Docker deployment on Render.',
    tech: ['Next.js', 'Express', 'MongoDB', 'JWT', 'GSAP', 'Docker'],
  },
  {
    code: 'ARC-02',
    title: 'Full-Stack E-Commerce Platform',
    category: 'Commerce / MVC',
    description:
      'Production e-commerce platform with JWT auth, bcrypt hashing, inventory management, exclusive member tiers, and React + Express MVC architecture.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bcrypt'],
  },
  {
    code: 'ARC-03',
    title: 'Travel City SVG World Tracker',
    category: 'Data Visualization',
    description:
      'Interactive country & city tracker backed by PostgreSQL, dynamic SVG world map highlighting, and bulk CSV import.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'EJS', 'SVG', 'CSV'],
  },
  {
    code: 'ARC-04',
    title: '2D Sword Fighting Engine',
    category: 'Systems / C++',
    description:
      'Desktop combat game engineered in C++ with Qt and SFML featuring OOP state machines, character customization, and real-time collision physics.',
    tech: ['C++', 'Qt', 'SFML', 'OOP'],
  },
  {
    code: 'ARC-05',
    title: 'Live Stock Market Analyzer',
    category: 'Algorithms / C++',
    description:
      'Real-time market simulator demonstrating custom C++ data structures and algorithmic time-series evaluation.',
    tech: ['C++', 'DSA', 'RAD'],
  },
  {
    code: 'ARC-06',
    title: 'Socket-Based Real-Time Social App',
    category: 'Networking / Python',
    description:
      'Low-level TCP socket social platform with persistent real-time chat, friend requests, media sharing, and CustomTkinter UI.',
    tech: ['Python', 'TCP Sockets', 'CustomTkinter', 'JSON'],
  },
  {
    code: 'ARC-07',
    title: 'MLSA Microsoft Chapter Flagship',
    category: 'Community / Web',
    description:
      'Official chapter portal for Microsoft Learn Student Ambassadors at Bahria University managing events, member directories, and announcements.',
    tech: ['React.js', 'JavaScript', 'CSS'],
  },
  {
    code: 'ARC-08',
    title: 'Role-Based Blogging CMS',
    category: 'Full-Stack / Cloud',
    description:
      'Multi-author publishing platform with RBAC permissions, media uploads, bcrypt security, and MongoDB Atlas cloud storage.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
  },
];

export const EXPERIENCE = [
  {
    period: 'Current',
    role: 'Founder & Lead Engineer',
    company: 'ZLab Services',
    location: 'Islamabad, Pakistan',
    url: 'https://zlabservices.site',
    highlights: [
      'Deliver production AI and software systems for global clients, including document-aware RAG platforms and subscription SaaS backends.',
      'Architect end-to-end security, cloud deployment, and billing pipelines across FastAPI, Next.js, and PostgreSQL.',
    ],
    tech: ['FastAPI', 'Next.js', 'RAG / LLMs', 'PostgreSQL', 'Docker'],
  },
  {
    period: 'Jun — Aug 2025',
    role: 'Backend Developer',
    company: 'VaultsPay',
    location: 'Remote · Dubai, UAE',
    highlights: [
      'Built Spring Boot REST APIs and Java microservices for a high-throughput fintech payment platform.',
      "Implemented an Apache Kafka event-driven architecture and Redis caching layer for the platform's backend services.",
      'Refactored critical transaction paths to reduce API response latency under production load.',
    ],
    tech: ['Spring Boot', 'Java', 'Kafka', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    period: 'Jun 2024 — 2025',
    role: 'Director IT',
    company: 'Microsoft Learn Student Ambassadors (MLSA) — Bahria University',
    location: 'Islamabad, Pakistan',
    highlights: [
      'Oversaw chapter IT infrastructure, event platforms, workflow automation, and web engineering teams.',
    ],
    tech: ['React.js', 'Automation', 'Team Leadership'],
  },
  {
    period: 'Aug — Dec 2024',
    role: 'Node.js Developer & Team Lead (Contract)',
    company: 'CodeCrafters',
    location: 'Remote',
    highlights: [
      'Built REST APIs with Node.js/Express and MongoDB, maintaining 90%+ automated test coverage through rigorous PR reviews.',
      'Mentored 3 junior developers on backend architecture and Node.js best practices.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Docker', 'GitHub Actions'],
  },
  {
    period: 'Mar — Aug 2024',
    role: 'Full Stack Developer',
    company: 'QuantaByte',
    location: 'Pakistan',
    highlights: [
      'Built REST APIs with Node.js/Express and optimized database queries from 1.2s down to 350ms (−71% latency).',
      'Managed automated CI/CD deployment pipelines with GitHub Actions.',
    ],
    tech: ['Node.js', 'Express.js', 'React', 'PostgreSQL', 'MongoDB', 'Docker'],
  },
  {
    period: 'Jan — Apr 2024',
    role: 'Founder & Owner',
    company: 'Khyberkicks',
    location: 'Pakistan',
    highlights: [
      'Launched direct-to-consumer e-commerce brand achieving 20% sales growth through storefront engineering and digital acquisition.',
    ],
    tech: ['Shopify', 'E-Commerce', 'Analytics'],
  },
];

export const EDUCATION = {
  institution: 'Bahria University Islamabad',
  degree: 'BS Computer Science',
  period: 'Sep 2022 — Jan 2027 (expected)',
  coursework: [
    'Information Security',
    'Computer Networks',
    'Virtual Systems & Services',
    'Database Systems',
    'Data Structures & Algorithms',
  ],
  fyp: 'TME-Insight: Pathologist-Assisted H&E Nuclei and Spatial Tumor Microenvironment Decision Support (Supervisor: Sir Abdur Rehman; Team of 2)',
};

export const SKILLS = [
  {
    code: 'DOM-01',
    group: 'AI / ML',
    proof: ['TME-Insight', 'RAG · ESG', 'EverlearnAI'],
    items: [
      'PyTorch & TorchScript',
      'Model calibration & abstention',
      'RAG & Document Intelligence',
      'Claude & OpenAI APIs',
      'HuggingFace (ClimateBERT, FinBERT)',
    ],
  },
  {
    code: 'DOM-02',
    group: 'Security',
    proof: ['CEH', 'Strata', 'TME-Insight'],
    items: [
      'Certified Ethical Hacker (CEH)',
      'API Security & Rate Hardening',
      'OAuth 2.0 & JWT RBAC',
      'PostgreSQL Row-Level Security',
      'Container Hardening & cgroups',
      'Secrets & Provenance Hashing',
    ],
  },
  {
    code: 'DOM-03',
    group: 'Cloud & Networking',
    proof: ['Strata', 'VaultsPay', 'EverlearnAI'],
    items: [
      'AWS EC2 & Security Groups',
      'Nginx Reverse Proxy',
      'Docker & Resource Limits',
      'PM2 & Zero-Downtime Probes',
      'Linux Server Administration',
      'TCP/IP & Socket Programming',
    ],
  },
  {
    code: 'DOM-04',
    group: 'Backend Systems',
    proof: ['VaultsPay', 'QuantaByte', 'CodeCrafters'],
    items: [
      'FastAPI',
      'Node.js / Express',
      'Spring Boot',
      'Apache Kafka',
      'Redis (RQ, BullMQ)',
      'REST & GraphQL',
      'Lemon Squeezy & Safepay Billing',
    ],
  },
  {
    code: 'DOM-05',
    group: 'Databases',
    proof: ['TME-Insight', 'BU Buddy'],
    items: ['PostgreSQL', 'MongoDB', 'Firebase / Firestore', 'MySQL', 'Redis'],
  },
  {
    code: 'DOM-06',
    group: 'Languages',
    proof: [],
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'Dart'],
  },
  {
    code: 'DOM-07',
    group: 'Frontend & Mobile',
    proof: ['DevPost AI', 'BU Buddy'],
    items: ['React', 'Next.js', 'Flutter', 'Tailwind CSS', 'GSAP'],
  },
];

export const ACHIEVEMENTS = [
  { title: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council / NAVTTC', metric: 'Certified' },
  { title: 'VS Code Marketplace', issuer: 'Published Extensions', metric: '10,000+ installs' },
  { title: 'ZUBIFIED on Instagram', issuer: 'Engineering Content', metric: '1M+ views' },
  { title: 'Open Source Author', issuer: 'GitHub (@LunarLogician)', metric: 'Published packages' },
];

export const CERTIFICATIONS = [
  {
    title: 'Certified Ethical Hacker (CEH, CHFI)',
    issuer: 'NAVTTC, Government of Pakistan',
    date: 'Jul 2025',
    level: 'Certification',
  },
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Coursera (Authorized by Google)',
    date: 'Jun 2025',
    level: 'Certified',
  },
  {
    title: 'Ethical Hacking Fundamentals',
    issuer: 'Coursera',
    date: 'Apr 2025',
    level: 'Certified',
  },
  {
    title: 'Full-Stack Web Developer Bootcamp',
    issuer: 'Udemy (Node, React, PostgreSQL, Web3)',
    date: '2024',
    level: 'Professional',
  },
  {
    title: 'Node.js & Express.js Certifications',
    issuer: 'Programming Hub',
    date: 'Jul 2024',
    level: 'Certified',
  },
  {
    title: 'Beginning C++ Programming (C++14/17 & STL)',
    issuer: 'Udemy',
    date: 'Jul 2024',
    level: 'Professional',
  },
  {
    title: 'Advanced JavaScript & Git Certifications',
    issuer: 'KG Coding & Programming Hub',
    date: 'Jul 2024',
    level: 'Advanced',
  },
  {
    title: 'Qt Framework Technical Support & CompPEC 2024',
    issuer: 'Yota / Bahria & COMSATS Islamabad',
    date: 'Oct 2024',
    level: 'Technical Honor',
  },
];

export const FREELANCE_PLATFORMS = [
  {
    name: 'Upwork',
    badge: 'TOP RATED PLUS · 100% JSS',
    url: 'https://www.upwork.com/freelancers/zubairm35',
    description: 'Top Rated Plus engineer delivering full-stack, AI, and secure backend systems.',
    rating: '100% Success',
    projects: '15+ Delivered',
    specialties: ['React / Next.js', 'Node.js & FastAPI', 'AI / RAG', 'MERN & Cloud'],
    features: [
      'Top Rated Plus Distinction',
      '100% Job Success Score',
      'Free Architectural Consultation',
      'Long-Term Production Retainers',
    ],
  },
  {
    name: 'Fiverr',
    badge: '5.0★ RATING · 25+ ORDERS',
    url: 'https://www.fiverr.com/s/GzrYaEa',
    description: 'High-craft full-stack applications, custom REST APIs, and cloud deployments.',
    rating: '5.0 ★',
    projects: '25+ Delivered',
    specialties: ['Full Stack Apps', 'Secure REST APIs', 'Frontend Architecture', 'AWS / Vercel'],
    features: [
      '5.0-Star Verified Average Rating',
      'Free Technical Scope Assessment',
      'Transparent Milestone Delivery',
      'Flexible Global Timezone Overlap',
    ],
  },
];

export const SERVICES = [
  {
    code: 'SRV-01',
    title: 'Full Stack Web & AI Product Development',
    description:
      'End-to-end production web applications and AI/RAG SaaS platforms using Next.js, FastAPI/Node.js, PostgreSQL/MongoDB, billing webhooks, and cloud deployment.',
    price: 'Starting at $150',
  },
  {
    code: 'SRV-02',
    title: 'Responsive Frontend Architecture',
    description:
      'Pixel-accurate, high-performance interfaces engineered with React, Next.js, TypeScript, Tailwind CSS, and smooth GSAP motion.',
    price: 'Starting at $100',
  },
  {
    code: 'SRV-03',
    title: 'Secure Backend & Event-Driven APIs',
    description:
      'Hardened REST/GraphQL backends with JWT/OAuth 2.0, Row-Level Security, Redis queues, and scalable Node.js, FastAPI, or Spring Boot services.',
    price: 'Starting at $80',
  },
  {
    code: 'SRV-04',
    title: 'Cloud Deployment & Container Hardening',
    description:
      'Deploy and lock down applications across AWS EC2, Docker, Nginx, Railway, Render, or Vercel with custom domains, SSL/HSTS, and zero-downtime probes.',
    price: 'Starting at $70',
  },
  {
    code: 'SRV-05',
    title: 'Authentication & RBAC Integration',
    description:
      'Complete auth flows with OAuth 2.0, JWT rotation, bcrypt password security, protected routes, and per-tenant database isolation.',
    price: 'Starting at $60',
  },
];

export const CLIENT_TESTIMONIAL = {
  name: 'Adam',
  platform: 'Verified Fiverr Client',
  rating: '5.0 ★',
  comment:
    'Muhammad delivered an exceptional e-commerce platform. His attention to detail and communication throughout the project was outstanding.',
};

export const FAQS = [
  {
    question: 'What technologies and domains do you specialize in?',
    answer:
      'I work at the intersection of AI/ML (PyTorch, TorchScript, RAG, ClimateBERT/FinBERT, Claude/OpenAI APIs), Security (CEH certified, PostgreSQL RLS, OAuth 2.0/JWT, container hardening), and Backend/Cloud infrastructure (FastAPI, Node.js, Spring Boot, Kafka, Redis, Docker, AWS EC2, Next.js).',
  },
  {
    question: 'Are you available for full-time engineering roles or freelance commissions?',
    answer:
      'Yes — I am open to AI, Security, and Backend Engineering roles (remote or on-site) as well as client product commissions through ZLab Services, Upwork (Top Rated Plus), and Fiverr.',
  },
  {
    question: 'How can we start a conversation?',
    answer:
      'Reach out directly at zzubairahmed402@gmail.com, call/WhatsApp +92 312 3232695, connect on LinkedIn, or book a free consultation via ZLab Services / Upwork.',
  },
];

export interface BlogPostItem {
  id: number;
  code: string;
  title: string;
  excerpt: string;
  fullContent: string;
  category: string;
  readTime: string;
  date: string;
  tags: string[];
}

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 1,
    code: 'ESSAY // 01',
    title: 'Why Your Website Speed Matters (And How I Make It Lightning Fast)',
    excerpt:
      'When your website loads slowly, potential customers leave. Strategic optimization cuts load times below 2 seconds—driving 25–30% higher conversion rates.',
    fullContent:
      "Picture this: a potential client finds your website through Google, but it takes 8 seconds to load. By the time your homepage appears, they've already clicked away to your competitor. Website speed isn't just a technical detail – it's a crucial business asset that directly impacts your bottom line. Through strategic improvements like asset compression, streamlined code paths, query indexing, and smart edge caching, reducing loading time from several seconds to under 2 seconds typically results in 25–30% higher conversion rates and measurably stronger search rankings.",
    category: 'Performance Engineering',
    readTime: '3 min read',
    date: 'Dec 15, 2024',
    tags: ['Speed', 'Latency', 'Conversions', 'Core Web Vitals'],
  },
  {
    id: 2,
    code: 'ESSAY // 02',
    title: 'Keeping Your Business Data Safe: Defense-in-Depth Web Security',
    excerpt:
      'Data breaches destroy trust overnight. Implementing layered authentication, encrypted transport, RLS isolation, and automated recovery keeps uptime at 100%.',
    fullContent:
      "In today's digital landscape, a single security breach can cost a business its reputation and customer trust. When securing a platform, I build defense-in-depth layers: hardened authentication (OAuth 2.0 / JWT rotation), per-tenant database Row-Level Security, strict input validation, encrypted transport, verified payment webhooks, and automated backup recovery—enabling clients to scale with zero security incidents.",
    category: 'Cybersecurity',
    readTime: '4 min read',
    date: 'Dec 10, 2024',
    tags: ['CEH', 'Security', 'Data Protection', 'Zero-Trust'],
  },
  {
    id: 3,
    code: 'ESSAY // 03',
    title: 'Making Your Platform Handle Traffic Spikes Without Breaking',
    excerpt:
      'From 100 concurrent users to 10,000+ without dropping requests—query indexing, Redis caching, and resource-capped containers keep launches online.',
    fullContent:
      'Imagine your product goes viral or launches to thousands of concurrent users at once. Graceful horizontal and vertical scaling relies on three pillars: eliminating N+1 database bottlenecks (cutting 1.2s queries down to 350ms), introducing Redis caching and message queues (BullMQ / Kafka) to absorb burst writes, and running health-probed containers that never drop active connections during deploys.',
    category: 'Scalability',
    readTime: '3 min read',
    date: 'Dec 5, 2024',
    tags: ['Scalability', 'Redis', 'Kafka', 'High Availability'],
  },
  {
    id: 4,
    code: 'ESSAY // 04',
    title: 'Future-Proofing Software: Modular Architecture Over Throwaway Builds',
    excerpt:
      'Clean API boundaries, typed contracts, and containerized services let your product integrate new AI and payment capabilities without costly rewrites.',
    fullContent:
      'Yesterday’s rushed monolith becomes tomorrow’s technical debt. By building on clean REST/event contracts, strict TypeScript/Pydantic schemas, and containerized deployments, new capabilities—whether LLM RAG pipelines, subscription webhooks, or mobile Flutter clients—plug cleanly into your core system without expensive multi-month rewrites.',
    category: 'Architecture',
    readTime: '3 min read',
    date: 'Nov 28, 2024',
    tags: ['Modular Design', 'FastAPI', 'Next.js', 'Longevity'],
  },
  {
    id: 5,
    code: 'ESSAY // 05',
    title: 'Choosing the Right Technical Foundation for Long-Term Velocity',
    excerpt:
      'Matching system complexity to business stage—knowing when a lean monolith wins and when event-driven microservices pay off.',
    fullContent:
      'Every durable system begins with right-sized architecture. Early-stage products often win by consolidating sprawling services—just as merging fragmented Flask microservices into a unified FastAPI core cut operational complexity by 66% on our ESG RAG platform—while high-volume fintech ledgers benefit from Kafka event streaming and isolated service boundaries.',
    category: 'Systems Strategy',
    readTime: '4 min read',
    date: 'Nov 20, 2024',
    tags: ['Strategy', 'Architecture', 'Cost Efficiency'],
  },
  {
    id: 6,
    code: 'ESSAY // 06',
    title: 'Practical Cryptographic Provenance & Web3 Beyond Hype',
    excerpt:
      'From SHA-256 artifact provenance in clinical AI to verifiable audit trails and automated settlement.',
    fullContent:
      'Beyond speculative tokens, cryptographic primitives solve real engineering problems: SHA-256 slide and model hashing guarantees tamper-evident provenance in clinical pathology workflows, while programmable ledgers enable transparent supply-chain verification and automated milestone settlement.',
    category: 'Emerging Tech',
    readTime: '4 min read',
    date: 'Nov 15, 2024',
    tags: ['Provenance', 'SHA-256', 'Web3', 'Trust'],
  },
];

export const GROUNDED_QA = [
  {
    q: "Why didn't you use YOLO in TME-Insight?",
    keywords: ['yolo', 'tme', 'nuclei', 'hover', 'segmentation', 'pathology'],
    answer:
      'In H&E histopathology, thousands of nuclei touch or overlap. Standard bounding-box detectors like YOLO suppress valid neighbouring nuclei via NMS and lose exact nuclear boundaries. TME-Insight uses a multi-head HoVer-Net-style model with horizontal/vertical distance maps, Sobel energy, and marker-controlled watershed to separate touching nuclei (90.9% F1 neoplastic, Dice 0.84).',
    citation: 'TME-Insight §Architecture',
    projectId: 'tme-insight',
  },
  {
    q: 'How does Strata guarantee zero-downtime rollback?',
    keywords: ['strata', 'rollback', 'downtime', 'guardian', 'database_url', 'docker'],
    answer:
      'Strata builds each release as a versioned Docker image and runs an HTTP health probe against the candidate container on localhost before switching traffic. If the probe fails (e.g., missing DATABASE_URL), the candidate container is discarded, the previous healthy container stays live with zero downtime, and the DeepSeek AI Doctor diagnoses crash logs (95% confidence).',
    citation: 'Strata §Release Guardian',
    projectId: 'strata',
  },
  {
    q: 'What security controls have you shipped in production?',
    keywords: ['security', 'ceh', 'rls', 'oauth', 'jwt', 'docker.sock', 'env'],
    answer:
      'CEH certified defense-in-depth: PostgreSQL Row-Level Security per clinician + SHA-256 model provenance in TME-Insight; pre-build static blocking of committed .env files and /var/run/docker.sock mounts + 127.0.0.1 internal bindings + 512MB/1CPU cgroup caps in Strata; OAuth 2.0 token refresh in DevPost AI; and signed billing webhooks in EverlearnAI.',
    citation: 'Security §CEH Controls',
    projectId: 'strata',
  },
  {
    q: 'How did you cut database latency from 1.2s to 350ms?',
    keywords: ['latency', '350ms', 'quantabyte', 'database', 'query', 'optimize'],
    answer:
      'At QuantaByte I profiled slow Node.js/Express API endpoints, eliminated redundant round-trips, and optimized PostgreSQL/MongoDB queries and compound indexes—cutting response latency by 71% (1.2s → 350ms) under production load.',
    citation: 'Experience §QuantaByte',
    sectionId: 'experience',
  },
  {
    q: 'How does BU Buddy work without a university API?',
    keywords: ['bu buddy', 'bahria', 'scraping', 'firestore', '2.3s'],
    answer:
      "Because Bahria University's portal has no public API and takes ~5 minutes, I built a session-isolated WebView + JavaScript injection extraction layer backed by optimized Firestore read rules—delivering schedules, attendance, and results in 2.3 seconds.",
    citation: 'BU Buddy §Systems',
    projectId: 'bu-buddy',
  },
];

export interface TopologyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'core' | 'hub' | 'leaf';
  focus?: FocusFilter;
  projectId?: string;
  sectionId?: string;
}

export const TOPOLOGY_NODES: TopologyNode[] = [
  { id: 'core', label: 'ZUBAIR', x: 300, y: 270, type: 'core' },
  { id: 'ai', label: 'AI / ML', x: 160, y: 155, type: 'hub', focus: 'AI / ML' },
  { id: 'sec', label: 'SECURITY', x: 440, y: 155, type: 'hub', focus: 'Security' },
  { id: 'net', label: 'CLOUD & NET', x: 300, y: 420, type: 'hub', focus: 'Cloud & Networking' },
  { id: 'tme', label: 'TME-Insight', x: 72, y: 72, type: 'leaf', projectId: 'tme-insight' },
  { id: 'rag', label: 'RAG · ESG', x: 235, y: 55, type: 'leaf', projectId: 'rag-esg-platform' },
  { id: 'ever', label: 'EverlearnAI', x: 60, y: 245, type: 'leaf', projectId: 'everlearn-ai' },
  { id: 'ceh', label: 'CEH', x: 365, y: 55, type: 'leaf', sectionId: 'experience' },
  { id: 'rls', label: 'RLS · JWT · OAuth', x: 528, y: 78, type: 'leaf', sectionId: 'stack' },
  { id: 'strata', label: 'Strata', x: 540, y: 250, type: 'leaf', projectId: 'strata' },
  { id: 'ec2', label: 'AWS EC2', x: 158, y: 505, type: 'leaf', projectId: 'strata' },
  { id: 'kafka', label: 'Kafka · VaultsPay', x: 300, y: 528, type: 'leaf', sectionId: 'experience' },
  { id: 'docker', label: 'Docker · Nginx', x: 442, y: 505, type: 'leaf', projectId: 'strata' },
];

export const TOPOLOGY_EDGES: [string, string][] = [
  ['core', 'ai'],
  ['core', 'sec'],
  ['core', 'net'],
  ['ai', 'tme'],
  ['ai', 'rag'],
  ['ai', 'ever'],
  ['sec', 'ceh'],
  ['sec', 'rls'],
  ['sec', 'strata'],
  ['net', 'ec2'],
  ['net', 'kafka'],
  ['net', 'docker'],
  ['strata', 'net'],
  ['ai', 'sec'],
];


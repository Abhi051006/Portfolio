export type ProjectCategory = "All" | "AI & ML" | "Data & Systems" | "Full-Stack & Security";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  metrics?: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: "brain" | "chart" | "server" | "code" | "shield" | "layers";
  skills: { name: string; level?: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  details: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  status: string;
  description: string;
}

export const PROFILE = {
  name: "Dirisinapu Rushin Abhishek",
  shortName: "Rushin Abhishek",
  initials: "RA",
  headline: "Data Analytics & Python Enthusiast | B.Tech CSE (AI & DS)",
  typingRoles: [
    "Data Analytics & SQL Learner",
    "Python & Data Science Student",
    "Frontend UI & Product Builder",
    "AI-Assisted Rapid Prototyper",
  ],
  bio: "B.Tech Computer Science (AI & Data Science) undergraduate at Vishnu Institute of Technology with foundational strengths in Data Analytics, Python, SQL, and frontend UI design—using AI-assisted development to rapidly prototype and ship real-world web & AI products.",
  location: "Bhimavaram, Andhra Pradesh, India",
  email: "rushinabhishek@gmail.com",
  phone: "+91 7794814558",
  github: "https://github.com/Abhi051006",
  linkedin: "https://www.linkedin.com/in/abhishek0510",
  resumePath: "/sample_resume.pdf",
  availability: "Open to Data Analytics, Junior Data Science & AI Internships",
};

export const HIGHLIGHTS = [
  { label: "Public Repositories", value: "12+", detail: "AI, Data & Full-Stack" },
  { label: "Live Deployments", value: "Vercel", detail: "Production-hosted apps" },
  { label: "B.Tech CSE (AI & DS)", value: "7.78", detail: "CGPA (2024 – 2028)" },
  { label: "Failathon 2025", value: "Top 7", detail: "Out of 90+ teams" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "data-analytics",
    title: "Data Analytics & BI",
    subtitle: "Core focus — cleaning, querying & insights",
    icon: "chart",
    skills: [
      { name: "Data Cleaning & EDA", level: "Core" },
      { name: "SQL (Queries & Joins)", level: "Core" },
      { name: "Spreadsheets (Excel / Sheets)", level: "Core" },
      { name: "Data Visualization" },
      { name: "R (Google Data Analytics)" },
      { name: "Analytical Problem Framing" },
    ],
  },
  {
    id: "python-programming",
    title: "Python & Core Programming",
    subtitle: "Scripting, logic & data handling",
    icon: "brain",
    skills: [
      { name: "Python", level: "Core" },
      { name: "Pandas & NumPy Basics" },
      { name: "Problem Solving" },
      { name: "HTML5 & CSS3" },
      { name: "JavaScript / TypeScript Basics" },
    ],
  },
  {
    id: "frontend-design",
    title: "Frontend & UI Design",
    subtitle: "Clean layouts & responsive interfaces",
    icon: "code",
    skills: [
      { name: "Responsive Web Design", level: "Core" },
      { name: "Tailwind CSS" },
      { name: "UI/UX Layout & Wireframing" },
      { name: "Next.js & React (Basics)" },
    ],
  },
  {
    id: "ai-prototyping",
    title: "AI & Rapid Prototyping",
    subtitle: "Turning ideas into working MVPs",
    icon: "server",
    skills: [
      { name: "AI-Assisted Development", level: "Core" },
      { name: "Prompt Engineering" },
      { name: "LLM & RAG Concepts" },
      { name: "API Integration Basics" },
    ],
  },
  {
    id: "tools-deployment",
    title: "Tools & Deployment",
    subtitle: "Version control & shipping projects",
    icon: "shield",
    skills: [
      { name: "Git & GitHub", level: "Core" },
      { name: "VS Code" },
      { name: "Vercel Deployment" },
      { name: "AWS Cloud Basics" },
    ],
  },
  {
    id: "cs-core",
    title: "Academic & CS Foundations",
    subtitle: "B.Tech CSE (AI & DS) coursework",
    icon: "layers",
    skills: [
      { name: "DBMS" },
      { name: "Data Structures Basics" },
      { name: "Machine Learning Fundamentals" },
      { name: "Team Leadership & Events" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "level-up",
    title: "LevelUp — Placement, Study & Habit Tracker",
    tagline: "Data Analytics & Data Science career roadmap, smart timetable, analytics dashboard & internship CRM",
    category: "Data & Systems",
    featured: true,
    description:
      "An outcome-driven web & Android platform built to track 458+ structured Data Analytics, Data Science, and ML topics across 6 career tracks—combining an adaptive Smart Timetable, habit heatmaps, Recharts progress analytics, and an internship application CRM.",
    highlights: [
      "Structured 458+ topics across Stream 1 (Data Analytics: Excel, SQL, Python, Statistics, EDA, Power BI) and Stream 2 (DS, ML & AI).",
      "Built an Overview & Analytics Dashboard with Recharts visualizations, 6 track completion rings, and Planned vs. Actual study hour tracking.",
      "Implemented a 5-step onboarding wizard, adaptive Smart Timetable, daily/weekly streak tracking, and a 200-application CRM pipeline.",
      "Backed by Next.js 15, TypeScript, Tailwind CSS, Drizzle ORM (LibSQL/Neon), NextAuth v5, and packaged as an Android APK.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle ORM", "Recharts", "NextAuth"],
    metrics: ["458+ Topics", "6 Career Tracks", "Analytics Dashboard", "Web + Android APK"],
    githubUrl: "https://github.com/Abhi051006/level-up",
    liveUrl: "https://level-up-six-theta.vercel.app/",
  },
  {
    id: "rag-model",
    title: "Voice-Enabled RAG Platform",
    tagline: "Voice-first Retrieval-Augmented Generation with live data ingestion & 4-stage guardrails",
    category: "AI & ML",
    featured: true,
    description:
      "Production-ready, voice-enabled RAG system built for HH Goa 2026 featuring real-time speech transcription, live multi-source data connectors, delta upserts, and full pipeline latency observability.",
    highlights: [
      "Engineered a 7-stage timed RAG orchestrator with full trace JSON and P50/P70/P100 latency percentile telemetry.",
      "Implemented 5 chunking strategies (Fixed, Sentence, Paragraph, Recursive, Metadata-aware) with delta upserts and freshness timestamps.",
      "Integrated 4-stage guardrails covering Safety, Relevance, Sufficiency, and Grounding alongside live News, Finance, Weather, and Wikipedia connectors.",
      "Added Sarvam AI STT and Web Speech API voice input inside a clean ChatGPT-inspired interface.",
    ],
    techStack: ["Python", "RAG", "Sarvam AI STT", "Vector Search", "Guardrails", "Vercel"],
    metrics: ["7-Stage Pipeline", "5 Chunking Strategies", "4-Stage Guardrails", "Live on Vercel"],
    githubUrl: "https://github.com/Abhi051006/rag_model",
    liveUrl: "https://rag-model-liard.vercel.app",
  },
  {
    id: "agentforge-codepro",
    title: "AgentForge: Multi-Agent Engineering Studio",
    tagline: "Autonomous Architect, Coder, Tester & Staff Reviewer workflow powered by LangGraph",
    category: "AI & ML",
    featured: true,
    description:
      "Autonomous multi-agent software engineering system orchestrating specialized Architect, Coder, Test Engineer, and Staff Reviewer agents with cyclic self-healing loops.",
    highlights: [
      "Built a LangGraph StateGraph state machine with cyclic self-healing transitions (architect -> coder -> tester -> reviewer -> repair/persist).",
      "Integrated Google Gemini API (gemini-2.0-flash / gemini-1.5-pro) via google-genai and langchain-google-genai.",
      "Exposed execution pipelines through FastAPI and an interactive Streamlit control studio backed by automated Pytest verification.",
    ],
    techStack: ["Python", "LangGraph", "Gemini API", "FastAPI", "Streamlit", "Pytest"],
    metrics: ["4 Specialized Agents", "Self-Healing Loop", "Automated Pytest"],
    githubUrl: "https://github.com/Abhi051006/agentforge-codepro",
  },
  {
    id: "cliprush",
    title: "ClipRush Studio — Local-First AI Shorts",
    tagline: "Automated long-form to 9:16 vertical shorts pipeline with local AI transcription & audio profiling",
    category: "Data & Systems",
    featured: true,
    description:
      "100% local-first AI video production studio that transforms long-form videos into high-retention 9:16 Shorts using speech transcription, highlight detection, and audio energy profiling.",
    highlights: [
      "Runs AI speech transcription, highlight detection, and audio energy signal profiling completely locally with optional NVIDIA CUDA acceleration.",
      "Generates synchronized subtitles and renders 9:16 vertical video optimized for YouTube Shorts, TikTok, and Instagram Reels.",
      "Documented end-to-end with formal Product Requirements (PRD) and System Architecture (TDD) specs.",
    ],
    techStack: ["Python", "Local Speech AI", "Audio Profiling", "CUDA", "FFmpeg"],
    metrics: ["100% Local-First", "CUDA Accelerated", "9:16 Auto-Render"],
    githubUrl: "https://github.com/Abhi051006/cliprush",
  },
  {
    id: "jarvis",
    title: "JARVIS — Personal AI Operating System",
    tagline: "Event-driven local-first AI assistant OS with vector semantic memory & DAG task planning",
    category: "AI & ML",
    description:
      "Modular, event-driven AI assistant OS designed for natural language interaction, long-term semantic memory retrieval, and multi-step tool execution.",
    highlights: [
      "Architected with Dependency Injection and an async Event Bus so LLMs, memory engines, speech providers, and tools are cleanly swappable.",
      "Built a short-term and long-term semantic memory engine powered by vector search.",
      "Implemented intent routing, DAG-based task breakdown, tool dispatch, and dynamic re-planning.",
    ],
    techStack: ["Python", "Async Event Bus", "Vector Search", "DAG Planning", "Modular LLMs"],
    metrics: ["DAG Task Engine", "Vector Memory", "Local-First"],
    githubUrl: "https://github.com/Abhi051006/Jarvis",
  },
  {
    id: "judy-ai",
    title: "JUDY AI OS — Quantum Command Center",
    tagline: "3D WebGL HoloCore visualizer with multimodal Gemini Vision & voice command engine",
    category: "AI & ML",
    description:
      "JARVIS-inspired Quantum AI Operating System and smart command center combining a 14,000-particle WebGL neural lattice with multimodal Gemini Vision and voice synthesis.",
    highlights: [
      "Built an interactive 14,000-particle Three.js WebGL neural lattice with gyroscopic gimbals and real-time audio FFT reactivity.",
      "Integrated Google Gemini multimodal vision scanning for live camera optical reconnaissance.",
      "Implemented voice synthesis output and smart ecosystem control endpoints via React 19, TypeScript, and Express.",
    ],
    techStack: ["React 19", "TypeScript", "Three.js", "Tailwind CSS", "Gemini Vision", "Express"],
    metrics: ["14K Particle WebGL", "Audio FFT Reactive", "Multimodal AI"],
    githubUrl: "https://github.com/Abhi051006/Judy",
  },
  {
    id: "global-trade-nexus",
    title: "Global Trade Nexus (GTN)",
    tagline: "Dual-domain affiliate commerce platform with FastAPI backend & Next.js storefront",
    category: "Full-Stack & Security",
    description:
      "High-performance decoupled affiliate commerce platform running a public consumer storefront and an admin control center on a unified FastAPI + SQL backend.",
    highlights: [
      "Built decoupled Next.js 16 (React 19) storefront and admin portals sharing a real-time FastAPI and SQLite/PostgreSQL backend.",
      "Implemented dynamic category filters, full-text product search, persistent cart state, and outbound affiliate tracking.",
      "Designed strict Pydantic request/response schemas and async API endpoints for high-concurrency catalog operations.",
    ],
    techStack: ["FastAPI", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "SQLite"],
    metrics: ["Dual-Domain Architecture", "Async FastAPI", "Full-Text Search"],
    githubUrl: "https://github.com/Abhi051006/global-trade-nexus",
  },
  {
    id: "cyber-knights-scanner",
    title: "Cyber Knights — APK & URL Threat Scanner",
    tagline: "Pre-installation Android APK static analysis and web vulnerability assessment platform",
    category: "Full-Stack & Security",
    description:
      "Web-based security analytics platform enabling developers to upload Android APKs or submit URLs for static threat analysis and transparent risk reporting.",
    highlights: [
      "Parses AndroidManifest.xml, permissions, hardcoded secrets, and security flags to flag potential malware hazards.",
      "Built with React + Vite frontend, Node.js/Express API, and Supabase (PostgreSQL, JWT Auth, and Storage).",
      "Generates structured, readable vulnerability assessment reports for pre-installation screening.",
    ],
    techStack: ["React", "Node.js", "Express", "Supabase", "PostgreSQL", "Static Analysis"],
    metrics: ["APK Static Analysis", "Supabase Auth & DB", "Risk Reports"],
    githubUrl: "https://github.com/Abhi051006/Cybersecurity-Vulnerability-Scanner",
  },
  {
    id: "id-generator",
    title: "HH Goa 2026 Frame & ID Generator",
    tagline: "Zero-login HTML5 Canvas PFP & Builder ID card generator with Supabase Open Graph sharing",
    category: "Full-Stack & Security",
    description:
      "Production React + TypeScript + Vite web app built for Hacker House Goa 2026 to generate branded 1080x1080 PFP frames and 1200x1500 Builder ID cards.",
    highlights: [
      "Performs fast client-side image composition using HTML5 Canvas with automatic EXIF mobile photo orientation correction.",
      "Integrates Supabase Storage to generate public shareable URLs with Open Graph previews for X/Twitter.",
      "Fully responsive down to 320px+ mobile screens with zero-login instant download.",
    ],
    techStack: ["React", "TypeScript", "Vite", "HTML5 Canvas", "Supabase Storage"],
    metrics: ["Client-Side Canvas", "EXIF Auto-Fix", "Live on Vercel"],
    githubUrl: "https://github.com/Abhi051006/ID_generator",
    liveUrl: "https://id-generator-amber.vercel.app",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI & Data Science)",
    institution: "Vishnu Institute of Technology (Autonomous), Bhimavaram",
    period: "2024 — 2028",
    grade: "CGPA: 7.78 / 10",
    details: "Core coursework in Machine Learning, Data Analytics, Algorithms, DBMS, and Software Design.",
  },
  {
    degree: "Intermediate (Class XII — MPC)",
    institution: "Andhra Pradesh Board of Intermediate Education (APBIE)",
    period: "Completed",
    grade: "86.6%",
    details: "Mathematics, Physics, and Chemistry specialization.",
  },
  {
    degree: "Secondary School Certificate (Class X)",
    institution: "Andhra Pradesh SSC Board",
    period: "Completed",
    grade: "86.1%",
    details: "Foundational mathematics, science, and analytical problem solving.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Interim POC (Point of Contact)",
    organization: "Entrepreneurship Cell (E-Cell), Vishnu Institute of Technology",
    period: "Current",
    description:
      "Leading startup incubation awareness, organizing technical workshops, and coordinating VIT's entrepreneurial ecosystem with academic leadership.",
    highlights: ["Ecosystem Coordination", "Workshop Operations", "Stakeholder Liaison"],
  },
  {
    role: "Organizing Head & Event Lead",
    organization: "InnovIT Hackathon & E-Summit 2K26",
    period: "2026",
    description:
      "Directed cross-functional student teams, task orchestration, and event operations to deliver VIT's flagship engineering hackathon and summit.",
    highlights: ["Cross-Functional Leadership", "Hackathon Operations", "Team Management"],
  },
  {
    role: "Marketing Intern",
    organization: "Talent Trek",
    period: "2025",
    description:
      "Executed community outreach, brand engagement, and digital growth campaigns that increased user enrollment metrics.",
    highlights: ["Campaign Analytics", "Community Outreach", "Growth Strategy"],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "7th Place — Failathon 2025",
    issuer: "National / Campus Problem-Solving Contest",
    status: "Top 8% (7 / 90+ Teams)",
    description: "Ranked 7th out of 90+ competing teams in an intensive rapid problem-solving competition.",
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    status: "In Progress",
    description: "End-to-end analytics workflow covering SQL, R, spreadsheets, data cleaning, and visualization.",
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google / Coursera",
    status: "Completed",
    description: "Foundational certification in analytical thinking, data ecosystems, and structured problem framing.",
  },
  {
    title: "Machine Learning Program",
    issuer: "VIT Mitra",
    status: "In Progress",
    description: "Applied curriculum covering regression models, classification, and neural network architectures.",
  },
  {
    title: "AWS Summer Intern & Frontend Credentials",
    issuer: "AWS / Talent Trek",
    status: "Completed",
    description: "Cloud computing fundamentals on AWS alongside frontend engineering certification.",
  },
];

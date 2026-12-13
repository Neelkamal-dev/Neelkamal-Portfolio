export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  date?: string;
  technologies: string[];
  builtContext?: string;
  whatBuilt: string[];
  engineeringHighlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "Internship" | "Full-time" | "Contract";
  overview: string;
  contributions: string[];
  technologies: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
  scoreType: "CGPA" | "Percentage";
  highlights?: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  description?: string;
}

export interface Achievement {
  title: string;
  highlight: string;
  description: string;
  badge?: string;
  url?: string;
}

export const PERSONAL_INFO = {
  name: "Neel Kamal",
  roleTitle: "Full-Stack Software Engineer & AI Systems Developer",
  statusBadge: "Available for Software Engineering & AI Roles",
  location: "Kota, Rajasthan, India",
  phone: "+91 9928203525",
  email: "neelkamalk199@gmail.com",
  bioHeadline: "Building resilient full-stack web applications and production-ready agentic AI systems.",
  bioSummary:
    "Software engineer with proven experience architecting scalable distributed backends, real-time collaboration platforms, and intelligent GenAI assistants. Experienced in React, Node.js, Express, PostgreSQL, Redis, Socket.IO, and the Gemini API.",
  socialLinks: {
    github: "https://github.com/Neelkamal-dev",
    linkedin: "https://linkedin.com/in/neelkamal-kumar",
    leetcode: "https://leetcode.com/u/Neelkamal_189/",
    geeksforgeeks: "https://www.geeksforgeeks.org/profile/neelkamal199",
    email: "mailto:neelkamalk199@gmail.com",
  },
  resumePath: "/Neel_Kamal_Resume.pdf",
};

export const PROJECTS: Project[] = [
  {
    id: "orbit",
    title: "Orbit — Real-Time Team Collaboration Platform",
    tagline: "High-concurrency workspace platform with real-time sync, RBAC, and analytics.",
    category: "Full-Stack & Distributed Systems",
    featured: true,
    technologies: ["React", "Node.js", "PostgreSQL", "Prisma ORM", "Redis", "Socket.IO", "JWT"],
    builtContext: "Developed during Software Developer Internship at SoftSensor AI in a 2-member team.",
    whatBuilt: [
      "Engineered multi-tenant workspaces with interactive Kanban boards, role-based access control (RBAC), and analytics dashboards.",
      "Integrated bidirectional real-time event streaming and instant chat using Socket.IO.",
      "Designed secure JWT token authentication with Redis-backed session management and fast invalidation.",
    ],
    engineeringHighlights: [
      "Prisma ORM query optimization with PostgreSQL indexes and concurrent batching via Promise.all().",
      "Redis memory-efficient caching for low-latency active session verification and socket channel orchestration.",
      "Strict data isolation between team workspaces with granular permission checks on every REST and WebSocket handler.",
    ],
    githubUrl: "https://github.com/lakshay-porwal/Orbit",
    liveUrl: "https://orbit-seven-hazel.vercel.app/",
  },
  {
    id: "ai-weather-assistant",
    title: "AI Weather Assistant",
    tagline: "Agentic conversational assistant with autonomous tool execution and live weather telemetry.",
    category: "AI & GenAI Systems",
    featured: false,
    technologies: ["React 19", "Vite", "Tailwind CSS", "Express.js", "Gemini API", "REST APIs"],
    whatBuilt: [
      "Architected a ChatGPT-style conversational assistant powered by the Gemini API with autonomous multi-turn tool routing.",
      "Implemented a backend tool registry enabling the model to dynamically inspect, query, and synthesize real-time meteorological data.",
      "Constructed a responsive client interface with Markdown parsing, syntax highlighting, conversation persistence, and streaming tokens.",
    ],
    engineeringHighlights: [
      "Extensible tool calling engine with strict JSON schema verification before external API execution.",
      "Robust state synchronization preserving conversation context across agentic loops.",
      "Optimized client rendering with React 19 concurrent features and streaming chunks.",
    ],
    githubUrl: "https://github.com/Neelkamal-dev/AI-Weather-Assistant",
    liveUrl: "https://ai-weather-assistant-six.vercel.app/",
  },
  {
    id: "unispecs",
    title: "UniSpecs — AI Product Intelligence",
    tagline: "AI-powered pipeline extracting verified industrial product specifications from websites and PDF datasheets.",
    category: "AI & GenAI Systems",
    featured: false,
    technologies: ["Python", "FastAPI", "LangGraph", "Gemini API", "REST APIs"],
    whatBuilt: [
      "Built an AI-powered pipeline to extract industrial product specifications from websites and PDF datasheets.",
      "Implemented source verification, conflict resolution, and unit normalization for reliable product data.",
      "Developed REST APIs and structured data exports for standardized product records.",
    ],
    engineeringHighlights: [
      "Stateful LangGraph extraction workflows with automated source verification, conflict resolution, and unit normalization across multi-format datasheets.",
      "FastAPI backend exposing standardized REST endpoints and structured product record exports.",
    ],
    githubUrl: "https://github.com/Neelkamal-dev/UniSpecs",
    liveUrl: "https://unispecs.vercel.app/",
  },
  {
    id: "smart-job-tracker",
    title: "Smart Job Application Tracker",
    tagline: "Structured application lifecycle management with relational schema optimizations.",
    category: "Backend & Systems",
    featured: false,
    date: "Jan 2026",
    technologies: ["Node.js", "Express.js", "MySQL", "REST APIs", "SQL Indexing"],
    whatBuilt: [
      "Developed an end-to-end recruitment tracking engine with normalized 3NF MySQL relational database schemas.",
      "Built resilient RESTful API endpoints for candidate application lifecycles, interview stages, and status transitions.",
      "Designed streamlined CRUD pipelines with robust parameter validation and error-handling middleware.",
    ],
    engineeringHighlights: [
      "Optimized relational query execution using composite B-Tree indexes and tuned JOIN queries for sub-millisecond lookups.",
      "Implemented strict database constraints ensuring transactional integrity across multi-stage application workflows.",
    ],
    githubUrl: "https://github.com/Neelkamal-dev",
    liveUrl: "https://github.com/Neelkamal-dev",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "SoftSensor AI",
    role: "Software Developer Intern",
    period: "May 2026 – Jun 2026",
    location: "Remote",
    type: "Internship",
    overview:
      "Collaborated in a core two-member engineering team to design, build, and deploy scalable full-stack web applications following strict Agile methodologies.",
    contributions: [
      "Engineered robust RESTful APIs in Node.js/Express with secure JWT authentication and granular route protection.",
      "Integrated real-time bidirectional communication using Socket.IO for live collaboration and state synchronization.",
      "Participated across the complete SDLC: relational database schema design, feature development, integration testing, debugging, and production deployment.",
    ],
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Socket.IO", "JWT", "Prisma ORM", "Redis"],
  },
  {
    company: "Indian Railways – West Central Railway",
    role: "Intern – Signaling & Telecommunication (S&T)",
    period: "Jun 2025 – Jul 2025",
    location: "Kota, India",
    type: "Internship",
    overview:
      "Analyzed mission-critical operational data to improve communication reliability and support high-availability railway signaling systems.",
    contributions: [
      "Evaluated telemetry and operational communication streams to identify transmission bottlenecks across railway networks.",
      "Worked hands-on with enterprise-grade railway signaling infrastructure, networking hardware, and failover IT architectures.",
      "Collaborated with senior telecommunication engineers to audit protocol reliability under heavy real-world operational loads.",
    ],
    technologies: ["Signaling Protocols", "Telecommunication Systems", "Network Equipment", "Data Analysis", "IT Systems"],
  },
];

export const EDUCATION_LIST: Education[] = [
  {
    institution: "Rajasthan Technical University",
    degree: "B.Tech in Computer Science & Engineering",
    period: "Sep. 2023 – May 2027",
    location: "Kota, Rajasthan",
    score: "8.80 / 10",
    scoreType: "CGPA",
    highlights: [
      "Consistent academic performance maintaining 8.80/10 CGPA while balancing intensive full-stack projects.",
      "Core coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks.",
    ],
  },
  {
    institution: "Mahatma Gandhi Govt. School",
    degree: "Senior Secondary (Class XII)",
    period: "2022 – 2023",
    location: "Kota, Rajasthan",
    score: "87.40%",
    scoreType: "Percentage",
    highlights: ["Science & Mathematics curriculum with strong analytical and algorithmic foundations."],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["JavaScript", "TypeScript", "C++", "Python", "Java", "C", "SQL", "HTML/CSS"],
    description: "Multi-paradigm algorithmic problem solving and system development.",
  },
  {
    category: "Frontend Development",
    skills: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Zustand", "HTML5", "CSS3"],
    description: "Modern component architectures, state management, and accessible interfaces.",
  },
  {
    category: "Backend & Systems",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.IO", "JWT Authentication"],
    description: "Event-driven asynchronous services, real-time protocols, and secure auth.",
  },
  {
    category: "Databases & Storage",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Prisma ORM", "Redis"],
    description: "Relational schema design, query optimization, indexing, and in-memory caching.",
  },
  {
    category: "AI & GenAI Tools",
    skills: ["LangChain", "LangGraph", "Gemini API", "Prompt Engineering", "RAG (Retrieval-Augmented Generation)", "NLP Basics"],
    description: "Agentic tool calling, context embeddings, and multi-turn LLM integrations.",
  },
  {
    category: "Developer Tools & DevOps",
    skills: ["Git", "GitHub", "Docker", "Postman", "Linux", "VS Code"],
    description: "Version control workflows, containerization, and developer tooling.",
  },
  {
    category: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
    ],
    description: "Foundational computer science principles, memory models, and networking protocols.",
  },
  {
    category: "Professional Strengths",
    skills: ["Problem Solving", "Debugging & Profiling", "Team Collaboration", "Technical Communication", "Agile Practices"],
    description: "Engineering execution in fast-paced collaborative environments.",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "350+ Algorithmic Problems Solved",
    highlight: "LeetCode • HackerRank • GeeksforGeeks",
    description:
      "Deep problem-solving practice across Arrays, Binary Search, Trees, Graphs, and Dynamic Programming.",
    badge: "Algorithms",
  },
  {
    title: "Academic Excellence (8.80 CGPA)",
    highlight: "Rajasthan Technical University",
    description:
      "Maintained high academic standing while actively shipping full-stack production software and completing industry internships.",
    badge: "Academic",
  },
  {
    title: "Hackathons & Technical Contests",
    highlight: "LNMIIT Jaipur",
    description:
      "Collaborated in competitive multi-member team environments to engineer innovative software prototypes under tight constraints.",
    badge: "Competitions",
  },
];

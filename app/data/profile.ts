// Single source of truth for the home page content.
// Consolidated from the former /experience, /skills and /resume pages and
// app/components/about.tsx. Where those disagreed, values follow
// the old app/experience/data/experiences.ts.

export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "X (Twitter)" | "Email";
  href: string;
  handle: string;
};

export type Profile = {
  name: string;
  /** Shown in the hero as "<currentRole> @ <company>". */
  currentRole: string;
  company: string;
  companyUrl?: string;
  positioning: string;
  summary: string[];
  location: string;
  email: string;
  cvPath: string;
  photo: { src: string; alt: string };
  siteUrl: string;
  twitterHandle: string;
  socials: SocialLink[];
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  /** ISO year-month (for <time dateTime>) plus display label. */
  start: { iso: string; label: string };
  /** Undefined while this is the current role. */
  end?: { iso: string; label: string };
  type: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export type SkillGroup = {
  category: "Languages" | "Backend & Frameworks" | "AI / LLM" | "Data & Infra" | "ERP";
  skills: string[];
};

export const profile: Profile = {
  name: "Sonu Kumar",
  // TODO(owner): fill in. Use "Senior Software Engineer" only once confirmed.
  currentRole: "[CURRENT ROLE]",
  company: "[COMPANY]",
  positioning:
    "I build applied-AI and backend systems: RAG platforms, FastAPI microservices and enterprise ERP for government PSU clients.",
  summary: [
    "I design and build backend and applied-AI systems for enterprise clients. Most recently I led development of a RAG-based enterprise knowledge platform on LangChain, Qdrant and LLM APIs, built as modular FastAPI microservices.",
    "I also architected and deployed ERP solutions on Frappe and ERPNext that serve 4,000+ users at government PSU clients, including payroll with bulk arrear processing, GST compliance reporting and Ind AS 116 compliant property management.",
    "Before that I built the middleware between ERPNext and Zoho, and integrated WhatsApp Business, Shopify, Unicommerce and DocuSign into automated, event-driven workflows.",
    "I care about systems that hold up in production: clear service boundaries, well-indexed queries and workflows you can monitor.",
  ],
  location: "Noida, India",
  email: "sonukumarcode@gmail.com",
  cvPath: "/sonu_kumar.pdf",
  photo: { src: "/profile.jpeg", alt: "Portrait of Sonu Kumar" },
  siteUrl: "https://sonudev.vercel.app",
  twitterHandle: "@SonuKum29372459",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Sonupandit9693",
      handle: "Sonupandit9693",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sonukumarpandit/",
      handle: "sonukumarpandit",
    },
    {
      label: "X (Twitter)",
      href: "https://x.com/SonuKum29372459",
      handle: "@SonuKum29372459",
    },
    {
      label: "Email",
      href: "mailto:sonukumarcode@gmail.com",
      handle: "sonukumarcode@gmail.com",
    },
  ],
};

export const experiences: Experience[] = [
  {
    role: "Software Engineer – Applied AI & Backend Systems",
    company: "Cyfuture India Pvt Ltd",
    location: "Noida, India",
    start: { iso: "2024-07", label: "Jul 2024" },
    type: "Full-time",
    summary:
      "RAG-based enterprise knowledge platforms and ERP solutions for government PSU clients.",
    highlights: [
      "Led development of a RAG-based enterprise knowledge platform using LangChain, the Qdrant vector database and LLM APIs, architecting it as modular FastAPI microservices.",
      "Architected and deployed enterprise ERP solutions on Frappe Framework and ERPNext serving 4,000+ users at a government PSU.",
      "Built payroll and financial management systems with bulk arrear processing, GST compliance reporting and Ind AS 116 compliant property management.",
      "Optimized MariaDB performance through indexing strategies and query optimization, improving dashboard response times.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "LangChain",
      "Qdrant",
      "LLM APIs",
      "Frappe",
      "ERPNext",
      "MariaDB",
      "PostgreSQL",
      "Redis",
      "Apache Superset",
    ],
  },
  {
    role: "Software Developer",
    company: "Extension Technologies Pvt Ltd",
    location: "Delhi, India",
    start: { iso: "2023-07", label: "Jul 2023" },
    end: { iso: "2024-06", label: "Jun 2024" },
    type: "Full-time",
    summary:
      "Middleware and integrations for ERPNext and Zoho, with automated workflow systems.",
    highlights: [
      "Developed middleware for ERPNext and Zoho integration, delivering CRM/HRMS metadata in real time to auto-rendered UIs.",
      "Integrated WhatsApp Business, Shopify and Unicommerce APIs for automated lead and order synchronization.",
      "Built an email application with React, Vite and shadcn/ui to work around Frappe's IMAP/POP3 limitations, centralizing email inside the ERP.",
      "Implemented secure DocuSign OAuth integration for internal approval workflows.",
    ],
    tech: [
      "Python",
      "ERPNext",
      "Frappe",
      "React",
      "Vite",
      "REST APIs",
      "OAuth",
      "Zoho",
      "Shopify API",
      "DocuSign API",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Backend & Frameworks",
    skills: [
      "FastAPI",
      "Flask",
      "Django",
      "Celery",
      "SQLAlchemy",
      "REST APIs",
      "Microservices",
      "React",
      "Next.js",
    ],
  },
  {
    category: "AI / LLM",
    skills: [
      "LangChain",
      "RAG systems",
      "LLM APIs",
      "Multi-agent workflows",
      "Qdrant",
      "OpenCV",
      "Whisper API",
    ],
  },
  {
    category: "Data & Infra",
    skills: [
      "PostgreSQL",
      "MariaDB",
      "MySQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes",
      "AWS",
      "CI/CD",
      "Apache Superset",
    ],
  },
  {
    category: "ERP",
    skills: [
      "Frappe Framework",
      "ERPNext",
      "Payroll & finance modules",
      "GST compliance",
      "Zoho integration",
    ],
  },
];

/** Short, verifiable facts. All sourced from the existing site content. */
export const highlights: { value: string; label: string }[] = [
  { value: "4,000+", label: "ERP users at government PSU clients" },
  { value: "RAG", label: "Led an enterprise knowledge platform" },
  { value: "340+", label: "LeetCode problems solved" },
];

export const education = {
  degree: "Bachelor of Vocation in Software Development",
  school: "Maharshi Dayanand University",
  grade: "GPA 8.6/10",
};

// Single source of truth for the home page content.
// Older-role details come from the former app/experience/data/experiences.ts.

export type SocialLink = {
	label: "GitHub" | "LinkedIn" | "X" | "Email";
	href: string;
	handle: string;
};

export type Profile = {
	name: string;
	headline: string;
	/** Current role. Kept in one place so it can be changed later. */
	currentRole: { title: string; company: string };
	about: string;
	email: string;
	cvPath: string;
	photo: { src: string; alt: string };
	siteUrl: string;
	twitterHandle: string;
	socials: SocialLink[];
};

export type DatePoint = {
	/** ISO year-month for <time dateTime>; omitted while still a placeholder. */
	iso?: string;
	label: string;
};

export type Experience = {
	role: string;
	company: string;
	start: DatePoint;
	/** Undefined while this is the current role. */
	end?: DatePoint;
	highlights: string[];
	tech: string[];
};

export type Highlight = { value: string; label: string; detail: string };

export type SkillGroup = { category: string; skills: string[] };

export const profile: Profile = {
	name: "Sonu Kumar",
	headline:
		"Software Engineer · Frappe / ERPNext · Accounting integrations and AI-assisted engineering",
	currentRole: { title: "ERPNext Developer", company: "8848 Digital LLP" },
	about:
		"I'm a Frappe/ERPNext engineer at 8848 Digital LLP, where I build integrations and accounting modules for clients in healthcare, jewellery and bullion, e-commerce and logistics. In 2026 I logged over 1,800 hours across 12 projects. My largest was an end-to-end EMR ↔ ERPNext accounting integration that I took from analysis to production and then handed over to new team members. I also designed and directed a two-way ERPNext ↔ QuickBooks Online sync covering sales, purchases, banking, multi-currency and US sales tax, backed by 797 tests, a balance check across both systems, and a go-live runbook with rollback. I like hard data problems: reconciling every balance, tracing every mismatch to its root cause, and making failures visible instead of silent.",
	email: "sonukumarcode@gmail.com",
	cvPath: "/sonu_kumar.pdf",
	photo: { src: "/profile.jpeg", alt: "Portrait of Sonu Kumar" },
	siteUrl: "https://sonudev.vercel.app",
	twitterHandle: "@SonuKum29372459",
	socials: [
		{
			label: "GitHub",
			href: "https://github.com/sonupanditxd",
			handle: "sonupanditxd",
		},
		{
			label: "LinkedIn",
			href: "https://www.linkedin.com/in/sonukumarpandit/",
			handle: "sonukumarpandit",
		},
		{
			label: "X",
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

export const highlights: Highlight[] = [
	{
		value: "797",
		label: "automated tests",
		detail: "QuickBooks Online sync",
	},
	{
		value: "~14M",
		label: "GL rows",
		detail: "Report optimisation, 0 mismatches in 55,040 checks",
	},
	{
		value: "12",
		label: "projects",
		detail: "1,800+ hours in 2026",
	},
	{
		value: "3.5+",
		label: "years",
		detail: "Professional experience since Jul 2023",
	},
];

export const experiences: Experience[] = [
	{
		role: profile.currentRole.title,
		company: profile.currentRole.company,
		start: { iso: "2025-12", label: "Dec 2025" },
		highlights: [
			"Designed and directed a two-way ERPNext ↔ QuickBooks Online accounting sync (Python, Frappe v15, QBO API) covering sales, purchases, banking, multi-currency and US sales tax, with conflict handling and loop prevention.",
			"Built a cross-system balance check, a sync dashboard and one-click retry so failures are visible and fixable; grew the test suite to 797 tests and wrote the go-live runbook with cut-over and rollback.",
			"Ran AI-assisted development under engineering rules I set and enforced: issue-first work, an isolated test site, dry-run data repairs needing my approval, and every pull request reviewed and merged by me.",
			"Owned an end-to-end EMR ↔ ERPNext accounting integration (invoices, journal entries, COGS, payment reconciliation) from analysis to production, then refactored it into a config-driven sync engine with change detection and cancel-and-recreate.",
			"Optimised a Consolidated Trial Balance report on ~14M general-ledger rows with zero mismatches across 55,040 validation checks.",
			"Built a metal accounting module (hedge fixing, gold/silver journal entries, metal units, statement of account) and moved a marketplace integration into a shared connector architecture with shipping and payment-gateway fixes.",
			"Wrote root cause analyses for production issues and onboarded a new developer and consultant through knowledge-transfer sessions.",
		],
		tech: [
			"Python",
			"Frappe",
			"ERPNext",
			"MariaDB",
			"PostgreSQL",
			"JavaScript",
			"REST APIs",
			"QuickBooks Online API",
		],
	},
	{
		role: "Software Engineer – Applied AI & Backend Systems",
		company: "Cyfuture India Pvt Ltd",
		start: { iso: "2024-07", label: "Jul 2024" },
		// TODO(owner): replace with the real end date and add its ISO year-month.
		end: { label: "[CYFUTURE END DATE]" },
		highlights: [
			"Led development of a RAG-based enterprise knowledge platform using LangChain, the Qdrant vector database and LLM APIs, architected as modular FastAPI microservices.",
			"Architected and deployed enterprise ERP solutions on Frappe Framework and ERPNext serving 4,000+ users.",
			"Built payroll and financial management systems with bulk arrear processing, GST compliance reporting and Ind AS 116 compliant property management.",
			"Optimised MariaDB performance through indexing strategies and query optimisation, improving dashboard response times.",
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
		],
	},
	{
		role: "Software Developer",
		company: "Extension Technologies Pvt Ltd",
		start: { iso: "2023-07", label: "Jul 2023" },
		end: { iso: "2024-06", label: "Jun 2024" },
		highlights: [
			"Developed middleware for ERPNext and Zoho integration, delivering CRM/HRMS metadata in real time to auto-rendered UIs.",
			"Integrated WhatsApp Business, Shopify and Unicommerce APIs for automated lead and order synchronisation.",
			"Built an email application with React, Vite and shadcn/ui to work around Frappe's IMAP/POP3 limitations, centralising email inside the ERP.",
		],
		tech: ["Python", "ERPNext", "Frappe", "React", "REST APIs", "OAuth"],
	},
];

export const skills: SkillGroup[] = [
	{
		category: "ERP & Accounting",
		skills: ["Frappe", "ERPNext", "Accounting integrations", "GL / reporting"],
	},
	{ category: "Languages", skills: ["Python", "JavaScript", "SQL"] },
	{
		category: "Backend & APIs",
		skills: ["FastAPI", "Flask", "REST integrations", "Payment gateways"],
	},
	{ category: "Data", skills: ["MariaDB", "PostgreSQL", "Redis", "Qdrant"] },
	{
		category: "AI & Tooling",
		skills: ["LLM APIs", "RAG", "AI-assisted engineering workflows"],
	},
	{ category: "Frontend", skills: ["React", "Next.js", "Tailwind"] },
];

export const education = {
	degree: "Bachelor of Vocation in Software Development",
	school: "Maharshi Dayanand University",
	grade: "8.6/10",
};

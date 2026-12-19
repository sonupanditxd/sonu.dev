// Single source of truth for the home page content.
// Older-role details come from the former app/experience/data/experiences.ts.

export type SocialLink = {
	label: "GitHub" | "GitHub (work)" | "LinkedIn" | "X" | "Email";
	href: string;
	handle: string;
};

export type Profile = {
	name: string;
	/** Meta description and structured data; matches the hero intro. */
	description: string;
	hero: {
		status: string;
		/** Headline in two sentences; the second is set in italics. */
		headline: [string, string];
		intro: string;
	};
	/** Shown in the hero's profile.json terminal. */
	based: string;
	years: string;
	stack: string[];
	delivers: string[];
	/** Freelance hours, in IST. */
	hours: HoursSlot[];
	/** Current role. Kept in one place so it can be changed later. */
	currentRole: { title: string; company: string };
	/** About section, one string per paragraph. */
	about: string[];
	email: string;
	photo: { src: string; alt: string };
	siteUrl: string;
	twitterHandle: string;
	socials: SocialLink[];
};

/**
 * A block of freelance hours. `days` and `time` are shown as written; the other
 * fields let the page convert the block to the visitor's time zone.
 */
export type HoursSlot = {
	days: string;
	time: string;
	/** First and last day the block starts on: 0 = Monday … 6 = Sunday. */
	firstDay: number;
	lastDay: number;
	/** Start time in IST, 24-hour clock. */
	start: { hour: number; minute: number };
	/** Length of the block in hours. */
	length: number;
};

export type DatePoint = {
	/** ISO date or year-month for <time dateTime>. */
	iso?: string;
	label: string;
};

export type Experience = {
	role: string;
	company: string;
	start: DatePoint;
	/** Undefined while this is the current role. */
	end?: DatePoint;
	/** A short story paragraph: where it started, what I did, what changed. */
	story: string;
	/** At most three short lines. */
	highlights: string[];
	tech: string[];
};

export type Highlight = { value: string; label: string; detail: string };

export const profile: Profile = {
	name: "Sonu Kumar",
	description:
		"I build Frappe integrations and automations that move money data between your tools, with every transaction traced and every balance checked.",
	hero: {
		status: "available for freelance",
		headline: ["Stop reconciling by hand.", "Let your systems do it."],
		intro:
			"I build Frappe integrations and automations that move money data between your tools, with every transaction traced and every balance checked. What used to take your team days now runs on its own.",
	},
	based: "Gurugram",
	years: "3.5+",
	stack: ["frappe", "react", "fastapi"],
	delivers: ["integrations", "automations", "reconciliation"],
	hours: [
		{
			days: "Mon – Fri",
			time: "8:00 PM – 9:00 AM IST",
			firstDay: 0,
			lastDay: 4,
			start: { hour: 20, minute: 0 },
			length: 13,
		},
		{
			days: "Sat – Sun",
			time: "10:00 AM – 8:00 PM IST",
			firstDay: 5,
			lastDay: 6,
			start: { hour: 10, minute: 0 },
			length: 10,
		},
	],
	currentRole: { title: "Software Developer", company: "8848 Digital LLP" },
	about: [
		"I’m an Software Developer at 8848 Digital LLP. ERPNext is the business software many companies use to run their accounts, stock and sales. I build the parts that connect it to other systems, like accounting apps, payment gateways and online marketplaces, and I make sure the numbers stay right. I’ve been building business software since 2023, from an ERP used by 8,000+ people at a government PSU to a QuickBooks sync backed by 797 automated tests. The clients I work with are in jewellery and bullion, e-commerce and logistics, and in 2026 I delivered work across 12 projects.",
		"The part I enjoy most is the detective work: making every balance match, finding out exactly why a number is wrong, and making sure problems show up instead of hiding.",
	],
	email: "sonukumarcode@gmail.com",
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
			// Day-to-day work happens on this account.
			label: "GitHub (work)",
			href: "https://github.com/sonu8848",
			handle: "sonu8848",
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
		story:
			"I joined 8848 Digital in December 2025 to build ERPNext projects for clients. My largest was connecting a US jewellery client’s EMR system to ERPNext, with money in US dollars, euros, Ethiopian birr and other currencies. I took it from analysis to production and then handed it over to new teammates. Starting from an existing connector, I designed and directed a full two-way sync with QuickBooks Online, a widely used accounting app; for that work I used AI coding assistants under rules I set. I also moved a marketplace integration into a shared connector design with shipping, fixed payment-gateway failures, wrote root cause analyses for production issues, and onboarded a new developer and consultant.",
		highlights: [
			"797 automated tests behind the QuickBooks Online sync, plus a step-by-step go-live and rollback plan",
			"Made a consolidated trial balance report faster on ~14M ledger rows, with zero mismatches across 55,040 checks",
			"Built a metal accounting module for gold and silver: hedge fixing, journal entries and statements",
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
		role: "Software Developer",
		company: "Cyfuture India Pvt Ltd",
		start: { iso: "2024-07", label: "Jul 2024" },
		end: { iso: "2025-12-22", label: "Dec 2025" },
		story:
			"At Cyfuture I worked full-time on one large project: ERP software for a central government ministry. I designed and deployed it for more than 8,000 people using it at the same time, and it passed central-level audits. I automated payroll, from spotting which perks policy applies to splitting salaries across projects, which cut manual effort by 80% without losing accuracy. I also built a Pay Fixation system, which works out new pay after promotions and increments, including backdated amounts and foreign allowances, for more than 1,500 employees. When the database (MariaDB) struggled with large volumes of data, I tuned its queries and settings until it ran up to 100× faster.",
		highlights: [
			"Multi-currency property management following Ind AS 116, the accounting standard for leases, with automatic lease schedules, depreciation and rent checks",
			"Reconciliation and reporting tools for TDS and GST tax compliance, income and expenditure, and ageing (how long amounts have been outstanding), with interactive dashboards that handle 1,000+ records at once",
			"An automated lead extraction system that cut manual work by 70% and made CRM work faster",
		],
		tech: [
			"Python",
			"Frappe",
			"ERPNext",
			"JavaScript",
			"MariaDB",
			"Ind AS 116",
			"GST/TDS",
		],
	},
	{
		role: "Software Developer",
		company: "Extension Technologies Pvt Ltd",
		start: { iso: "2023-07", label: "Jul 2023" },
		end: { iso: "2024-06", label: "Jun 2024" },
		story:
			"This was where my career as a developer started. One of my main pieces of work was making ERPNext and Zoho work together: I built the go-between software (middleware) that passed customer and HR details across in real time. I connected ERPNext to WhatsApp Business, Shopify and Unicommerce, so new leads and orders arrived automatically instead of being typed in. Frappe’s built-in email had limits, so I built a separate email app in React that brought the team’s email into the ERP.",
		highlights: [
			"Added secure DocuSign sign-in (OAuth) so documents could be signed inside approval workflows",
			"Set up event-driven workflows and scheduled jobs to automate routine business tasks",
		],
		tech: ["Python", "ERPNext", "Frappe", "React", "REST APIs", "OAuth"],
	},
];

export const skills: string[] = [
	"Frappe",
	"React",
	"FastAPI",
	"MariaDB",
	"PostgreSQL",
];

// Shown under the skill chips: what I'm learning and where it's taking my work.
export const skillsNote = {
	lead: "Now learning: AI agents and automation.",
	body: "I’m growing into an AI-enabled engineer: one person using AI to ship agency-sized work. I automate your business, then turn its data into forecasts for your niche.",
};

export type Service = { title: string; body: string };

export const services: Service[] = [
	{
		title: "Frappe & ERPNext integrations",
		body: "Your ERP, plugged into everything: accounting apps, payment gateways, marketplaces and shipping.",
	},
	{
		title: "Finance automation & reconciliation",
		body: "Books that balance themselves. Mismatches caught before your accountant does.",
	},
	{
		title: "Custom Frappe apps & reports",
		body: "Modules, reports and print formats shaped around how your team actually works.",
	},
];

export type Step = { number: string; title: string; body: string };

export const steps: Step[] = [
	{
		number: "01",
		title: "Audit",
		body: "I find exactly where your numbers break.",
	},
	{
		number: "02",
		title: "Build with proof",
		body: "Tests, dry runs and a balance check on every change.",
	},
	{
		number: "03",
		title: "Go live, zero drama",
		body: "A step-by-step launch plan, with a rollback ready.",
	},
];

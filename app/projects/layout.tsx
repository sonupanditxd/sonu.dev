import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Projects",
	description:
		"Projects by Sonu Kumar: some from work, some built independently.",
	alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({
	children,
}: { children: React.ReactNode }) {
	return (
		<div className="relative min-h-screen bg-gradient-to-tl from-zinc-100 via-white to-zinc-100 dark:from-zinc-900 dark:via-zinc-400/10 dark:to-zinc-900 ">
			{children}
		</div>
	);
}

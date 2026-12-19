import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { XIcon } from "../components/x-icon";
import { profile, type SocialLink } from "../data/profile";

const icons: Record<SocialLink["label"], ReactNode> = {
	GitHub: <Github size={20} aria-hidden="true" />,
	"GitHub (work)": <Github size={20} aria-hidden="true" />,
	LinkedIn: <Linkedin size={20} aria-hidden="true" />,
	X: <XIcon size={18} />,
	Email: <Mail size={20} aria-hidden="true" />,
};

/** Lets a long handle wrap before its "@" (e.g. an email) instead of mid-word. */
function withBreakBeforeAt(handle: string) {
	const at = handle.indexOf("@", 1);
	if (at === -1) return handle;
	return (
		<>
			{handle.slice(0, at)}
			<wbr />
			{handle.slice(at)}
		</>
	);
}

export default function ContactPage() {
	return (
		<div className="flex min-h-screen flex-col bg-gradient-to-tl from-paper via-[#f6f0d0] to-paper dark:from-zinc-900/0 dark:via-zinc-900 dark:to-zinc-900/0">
			<Navigation />
			<main className="flex flex-1 flex-col justify-center w-full px-6 pt-20 pb-16 mx-auto max-w-7xl lg:px-8 md:pt-24 lg:pt-32">
				<div className="max-w-2xl mb-10 md:mb-16">
					<h1 className="text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-zinc-100">
						Contact
					</h1>
					<p className="mt-4 text-zinc-600 dark:text-zinc-400">
						Email is the quickest way to reach me. I'm also on GitHub, LinkedIn
						and X.
					</p>
				</div>
				<div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
					{profile.socials.map((s) => {
						const external = s.href.startsWith("http");
						return (
							<Card key={s.label}>
								<Link
									href={s.href}
									{...(external
										? { target: "_blank", rel: "noopener noreferrer" }
										: {})}
									className="p-4 relative flex flex-col items-center gap-4 duration-700 group md:gap-8 md:px-6 md:py-20 lg:px-8 lg:pb-32"
								>
									<span
										className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-300 via-zinc-300/50 dark:from-zinc-500 dark:via-zinc-500/50 to-transparent"
										aria-hidden="true"
									/>
									<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full text-zinc-700 group-hover:text-zinc-950 border-zinc-300 bg-white group-hover:border-zinc-500 dark:text-zinc-200 dark:group-hover:text-white dark:group-hover:bg-zinc-900 dark:border-zinc-500 dark:bg-zinc-900 dark:group-hover:border-zinc-200 drop-shadow-orange">
										{icons[s.label]}
									</span>
									<div className="z-10 flex w-full min-w-0 flex-col items-center">
										<span className="max-w-full text-center [overflow-wrap:anywhere] text-lg lg:text-xl font-medium duration-150 text-zinc-900 group-hover:text-black dark:text-zinc-200 dark:group-hover:text-white">
											{withBreakBeforeAt(s.handle)}
										</span>
										<span className="mt-4 text-sm text-center duration-1000 text-zinc-600 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-200">
											{s.label}
										</span>
									</div>
								</Link>
							</Card>
						);
					})}
				</div>
			</main>
			<footer className="w-full h-16 flex items-center justify-center text-sm text-zinc-600 dark:text-zinc-400">
				<p className="text-center">
					© {new Date().getFullYear()} {profile.name}. All rights reserved.
				</p>
			</footer>
		</div>
	);
}

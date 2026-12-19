"use client";
import { Github, Mail, Twitter } from "lucide-react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";

const socials = [
	{
		icon: <Twitter size={20} />,
		href: "https://x.com/SonuKum29372459",
		label: "Twitter",
		handle: "@SonuKum29372459",
	},
	{
		icon: <Mail size={20} />,
		href: "mailto:sonukumarcode@gmail.com",
		label: "Email",
		handle: "sonukumarcode@gmail.com",
	},
	{
		icon: <Github size={20} />,
		href: "https://github.com/sonupanditxd",
		label: "Github",
		handle: "sonupanditxd",
	},
];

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

export default function Example() {
	return (
		<div className=" bg-gradient-to-tl from-zinc-50 via-zinc-100 to-zinc-50 dark:from-zinc-900/0 dark:via-zinc-900 dark:to-zinc-900/0">
			<Navigation />
			<div className="container flex items-center justify-center min-h-screen px-4 mx-auto">
				<div className="grid w-full grid-cols-1 gap-8 mx-auto mt-32 sm:mt-0 sm:grid-cols-3 lg:gap-16">
					{socials.map((s) => (
						<Card>
							<Link
								href={s.href}
								target="_blank"
								className="p-4 relative flex flex-col items-center gap-4 duration-700 group md:gap-8 md:px-6 md:py-24 lg:px-8 lg:pb-48"
							>
								<span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-300 via-zinc-300/50 dark:from-zinc-500 dark:via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/>
								<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full text-zinc-700 group-hover:text-zinc-950 border-zinc-300 bg-white group-hover:border-zinc-500 dark:text-zinc-200 dark:group-hover:text-white dark:group-hover:bg-zinc-900 dark:border-zinc-500 dark:bg-zinc-900 dark:group-hover:border-zinc-200 drop-shadow-orange">
									{s.icon}
								</span>{" "}
								<div className="z-10 flex w-full min-w-0 flex-col items-center">
									<span className="max-w-full text-center [overflow-wrap:anywhere] text-lg lg:text-xl font-medium duration-150 xl:text-2xl text-zinc-900 group-hover:text-black dark:text-zinc-200 dark:group-hover:text-white font-display">
										{withBreakBeforeAt(s.handle)}
									</span>
									<span className="mt-4 text-sm text-center duration-1000 text-zinc-600 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-200">
										{s.label}
									</span>
								</div>
							</Link>
						</Card>
					))}
				</div>
			</div>
			<div className="w-full h-16 flex items-center justify-center text-sm text-zinc-600 dark:text-zinc-400">
				<p className="text-center">
					© {new Date().getFullYear()} Sonu Kumar. All rights reserved.
				</p>
			</div>
		</div>
	);
}

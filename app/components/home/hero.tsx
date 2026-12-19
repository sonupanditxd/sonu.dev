import Link from "next/link";
import Particles from "../particles";
import { profile } from "@/app/data/profile";
import { buttonClass } from "./styles";
import { HireLink } from "./hire-link";
import { Terminal } from "./terminal";

export function Hero() {
	const [plain, italic] = profile.hero.headline;
	return (
		<section
			aria-labelledby="hero-title"
			className="relative isolate overflow-hidden bg-gradient-to-tl from-zinc-50 via-zinc-200/60 to-white dark:from-black dark:via-zinc-600/15 dark:to-black"
		>
			<Particles className="absolute inset-0 -z-10 opacity-60" quantity={50} />
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-zinc-50 dark:to-black"
			/>
			<div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:pb-28 lg:pt-40">
				<div className="animate-hero-in motion-reduce:animate-none">
					<p className="flex items-center gap-2.5 font-mono text-sm text-zinc-700 dark:text-zinc-300">
						<span aria-hidden="true" className="relative flex h-2 w-2">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
						</span>
						{profile.hero.status}
					</p>
					<h1
						id="hero-title"
						className="mt-6 text-balance text-4xl leading-[1.12] text-zinc-950 sm:text-5xl lg:text-[3.15rem] dark:text-zinc-50"
					>
						{plain} <em className="italic">{italic}</em>
					</h1>
					<p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
						{profile.hero.intro}
					</p>
					<div className="mt-9 flex flex-wrap gap-3">
						<HireLink className={buttonClass("primary")}>Hire me</HireLink>
						<Link href="/projects" className={buttonClass("secondary")}>
							View projects
						</Link>
					</div>
				</div>
				<div className="animate-hero-in motion-reduce:animate-none [animation-delay:120ms]">
					<Terminal />
				</div>
			</div>
		</section>
	);
}

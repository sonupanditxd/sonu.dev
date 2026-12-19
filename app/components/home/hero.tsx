import Link from "next/link";
import { Download } from "lucide-react";
import Particles from "../particles";
import { profile } from "@/app/data/profile";
import { buttonClass } from "./styles";

export function Hero() {
	return (
		<section
			aria-labelledby="hero-title"
			className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-gradient-to-tl from-black via-zinc-600/20 to-black"
		>
			<Particles className="absolute inset-0 -z-10" quantity={80} />
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-black"
			/>
			<div className="mx-auto w-full max-w-5xl px-6 pb-16 pt-32 lg:px-8">
				<div className="max-w-4xl animate-hero-in motion-reduce:animate-none">
					<h1
						id="hero-title"
						className="font-display text-5xl leading-none tracking-tight text-zinc-50 sm:text-7xl md:text-8xl"
					>
						{profile.name}
					</h1>
					<p className="mt-6 text-balance text-lg font-medium leading-snug text-zinc-200 sm:text-xl">
						{profile.headline}
					</p>
					<p className="mt-3 text-base text-zinc-400">
						{profile.currentRole.title} @ {profile.currentRole.company}
					</p>
					<div className="mt-10 flex flex-wrap gap-3">
						<Link href="/projects" className={buttonClass("primary")}>
							View projects
						</Link>
						<Link href="/contact" className={buttonClass("secondary")}>
							Contact
						</Link>
						<a href={profile.cvPath} download className={buttonClass("ghost")}>
							<Download aria-hidden="true" className="h-4 w-4" />
							Download CV
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}

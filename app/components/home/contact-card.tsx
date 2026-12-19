import { Mail } from "lucide-react";
import { profile } from "@/app/data/profile";
import { sectionClass } from "./styles";
import { LocalHours } from "./local-hours";

// Dark in both themes. Text colours are checked for AA on zinc-950.
export function ContactCard() {
	const links = profile.socials.filter((s) => s.label !== "Email");
	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			tabIndex={-1}
			className={`${sectionClass} outline-none`}
		>
			<div className="rounded-3xl border border-zinc-800 bg-zinc-950 px-6 py-12 text-zinc-100 shadow-2xl shadow-zinc-900/20 sm:px-12 sm:py-16 dark:shadow-none">
				<p className="font-mono text-sm text-emerald-400">
					$ ./hire --project &quot;your idea&quot;
				</p>
				<h2
					id="contact-title"
					className="mt-5 max-w-2xl text-balance text-3xl leading-tight text-white sm:text-5xl sm:leading-[1.1]"
				>
					Got numbers that don’t add up?{" "}
					<em className="italic">Let’s fix that.</em>
				</h2>
				<p className="mt-5 text-lg text-zinc-400">I reply within a day.</p>

				<a
					href={`mailto:${profile.email}`}
					className={`mt-8 inline-flex max-w-full items-center gap-3 rounded-xl bg-white px-5 py-4 text-base font-medium text-zinc-950 transition-colors duration-200 hover:bg-zinc-200 sm:px-8 sm:py-5 sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950`}
				>
					<Mail aria-hidden="true" className="h-5 w-5 shrink-0" />
					{/* If it must wrap, wrap before the "@" rather than mid-word. */}
					<span>
						{profile.email.split("@")[0]}
						<wbr />@{profile.email.split("@")[1]}
					</span>
				</a>

				<div className="mt-10 border-t border-zinc-800 pt-8 font-mono text-sm leading-relaxed text-zinc-200">
					<p className="text-zinc-400">{"// freelance hours"}</p>
					<p className="whitespace-pre-wrap">
						{profile.hours.days}
						{"   "}
						{profile.hours.time}
					</p>
					<LocalHours className="whitespace-pre-wrap" />
				</div>

				<ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
					{links.map((link) => (
						<li key={link.label}>
							<a
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className="rounded-sm text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

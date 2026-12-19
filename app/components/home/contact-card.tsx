import { Mail } from "lucide-react";
import { profile } from "@/app/data/profile";
import { sectionClass } from "./styles";
import { LocalHours } from "./local-hours";

// Dark in both themes. Text colours are checked for AA on zinc-900.
export function ContactCard() {
	const links = profile.socials.filter((s) => s.label !== "Email");
	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			tabIndex={-1}
			className={`${sectionClass} outline-none`}
		>
			<div className="grid gap-8 rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-8 text-zinc-100 shadow-xl shadow-zinc-900/10 sm:px-10 sm:py-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10 dark:shadow-none">
				<div>
					<p className="font-mono text-xs text-emerald-400 sm:text-sm">
						$ ./hire --project &quot;your idea&quot;
					</p>
					<h2
						id="contact-title"
						className="mt-4 text-balance text-2xl leading-snug text-white sm:text-3xl"
					>
						Got numbers that don’t add up?{" "}
						<em className="italic">Let’s fix that.</em>
					</h2>
					<p className="mt-3 text-zinc-400">I reply within a day.</p>

					<a
						href={`mailto:${profile.email}`}
						className="mt-6 inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 font-medium text-zinc-950 transition-colors duration-200 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
					>
						<Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
						{/* If it must wrap, wrap before the "@" rather than mid-word. */}
						<span className="-translate-y-0.5 text-center">
							{profile.email.split("@")[0]}
							<wbr />@{profile.email.split("@")[1]}
						</span>
					</a>
				</div>

				<div className="flex flex-col justify-between gap-6 border-t border-zinc-800 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
					<div className="font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm">
						<p className="text-zinc-400">{"// freelance hours"}</p>
						{profile.hours.map((slot) => (
							<p key={slot.days} className="whitespace-pre-wrap">
								{slot.days}
								{"   "}
								{slot.time}
							</p>
						))}
						<LocalHours slots={profile.hours} className="mt-3" />
					</div>

					<ul className="flex flex-wrap gap-x-4 gap-y-2">
						{links.map((link) => (
							<li key={link.label}>
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="rounded-sm text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}

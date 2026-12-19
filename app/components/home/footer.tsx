import { Download } from "lucide-react";
import { profile } from "@/app/data/profile";
import { linkClass } from "./styles";

export function Footer() {
	return (
		<footer className="border-t border-zinc-200 dark:border-zinc-800/80">
			<div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
				<p>
					© {new Date().getFullYear()} {profile.name}
				</p>
				<ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
					{profile.socials
						.filter((s) => s.label !== "Email")
						.map((social) => (
							<li key={social.label}>
								<a
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									{social.label}
								</a>
							</li>
						))}
					<li>
						<a
							href={profile.cvPath}
							download
							className={`${linkClass} inline-flex items-center gap-1.5 text-zinc-900 dark:text-zinc-300`}
						>
							<Download aria-hidden="true" className="h-3.5 w-3.5" />
							Download CV
						</a>
					</li>
				</ul>
			</div>
		</footer>
	);
}

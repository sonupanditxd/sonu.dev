import Link from "next/link";
import { profile } from "@/app/data/profile";
import { buttonClass, sectionClass, sectionTitleClass } from "./styles";

export function ContactCta() {
	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			className={sectionClass}
		>
			<div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 px-6 py-10 sm:px-10 sm:py-12">
				<h2 id="contact-title" className={sectionTitleClass}>
					Get in touch
				</h2>
				<p className="mt-4 max-w-prose text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
					Email is the quickest way to reach me. You can also find me on GitHub,
					LinkedIn and X.
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<a
						href={`mailto:${profile.email}`}
						className={buttonClass("primary")}
					>
						Email me
					</a>
					<Link href="/contact" className={buttonClass("secondary")}>
						All contact options
					</Link>
				</div>
			</div>
		</section>
	);
}

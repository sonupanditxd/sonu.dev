import { services } from "@/app/data/profile";
import { bodyText, sectionClass, sectionTitleClass } from "./styles";

export function WhatIDo() {
	return (
		<section
			id="what-i-do"
			aria-labelledby="what-i-do-title"
			className={sectionClass}
		>
			<h2 id="what-i-do-title" className={sectionTitleClass}>
				What I do
			</h2>
			<ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
				{services.map((service) => (
					<li
						key={service.title}
						className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-white/[0.03]"
					>
						<h3 className="text-lg leading-snug text-zinc-950 dark:text-zinc-50">
							{service.title}
						</h3>
						<p className={`mt-3 leading-relaxed ${bodyText}`}>{service.body}</p>
					</li>
				))}
			</ul>
		</section>
	);
}

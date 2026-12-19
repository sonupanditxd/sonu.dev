import { experiences } from "@/app/data/profile";

import { bodyText, sectionClass, sectionTitleClass } from "./styles";

// Compact list: start year, designation and company. The story, highlights and
// tech for each role stay in profile.ts but are not shown on the home page.
export function Experience() {
	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			className={sectionClass}
		>
			<div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
				<div>
					<h2 id="experience-title" className={sectionTitleClass}>
						Experience
					</h2>
					<p className={`mt-4 max-w-sm leading-relaxed ${bodyText}`}>
						Software developer at 8848 Digital, connecting business systems and
						keeping their accounts right.
					</p>
				</div>

				<ol className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
					{experiences.map((job) => (
						<li
							key={`${job.company}-${job.start.iso}`}
							className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-4 py-4 sm:grid-cols-[4.5rem_minmax(0,1fr)]"
						>
							<time
								dateTime={job.start.iso}
								className="font-mono text-sm tabular-nums text-emerald-700 dark:text-emerald-400"
							>
								{job.start.iso?.slice(0, 4) ?? job.start.label}
							</time>
							{/* Designation rows stay in Inter; the rest of the body text is Neuton. */}
							<p className="font-inter text-base text-zinc-900 dark:text-zinc-100">
								{job.role}
								<span
									aria-hidden="true"
									className="text-zinc-500 dark:text-zinc-400"
								>
									{" · "}
								</span>
								<span className="sr-only">, </span>
								{/* inline-block keeps the company name together when the line wraps */}
								<span className="inline-block">{job.company}</span>
								{job.end ? null : (
									<span className="ml-2 inline-flex translate-y-[-1px] items-center gap-1.5 rounded-full bg-emerald-100 px-2 py-0.5 align-middle text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/30">
										<span
											aria-hidden="true"
											className="h-1.5 w-1.5 rounded-full bg-emerald-500"
										/>
										Present
									</span>
								)}
							</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

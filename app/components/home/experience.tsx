import { type DatePoint, experiences } from "@/app/data/profile";

import { chipClass, sectionClass, sectionTitleClass } from "./styles";

function DateLabel({ point }: { point: DatePoint }) {
	return point.iso ? (
		<time dateTime={point.iso}>{point.label}</time>
	) : (
		<>{point.label}</>
	);
}

export function Experience() {
	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			className={sectionClass}
		>
			<h2 id="experience-title" className={sectionTitleClass}>
				Experience
			</h2>

			<ol className="mt-10 border-l border-zinc-200 dark:border-zinc-800">
				{experiences.map((job) => (
					<li
						key={`${job.company}-${job.start.iso}`}
						className="relative pb-14 pl-8 last:pb-0 sm:pl-10"
					>
						<span
							aria-hidden="true"
							className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border ${
								job.end
									? "border-zinc-400 bg-zinc-50 dark:border-zinc-600 dark:bg-black"
									: "border-zinc-900 bg-zinc-900 dark:border-zinc-200 dark:bg-zinc-200"
							}`}
						/>
						<p className="text-sm text-zinc-600 dark:text-zinc-400">
							<DateLabel point={job.start} />
							{" – "}
							{job.end ? <DateLabel point={job.end} /> : "Present"}
						</p>
						<h3 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-100">
							{job.role}
						</h3>
						<p className="text-sm text-zinc-600 dark:text-zinc-400">
							{job.company}
						</p>

						<p className="mt-4 max-w-prose text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
							{job.story}
						</p>

						<ul
							aria-label="Highlights"
							className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 marker:text-zinc-400 dark:marker:text-zinc-600"
						>
							{job.highlights.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>

						<ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
							{job.tech.map((tech) => (
								<li key={tech} className={chipClass}>
									{tech}
								</li>
							))}
						</ul>
					</li>
				))}
			</ol>
		</section>
	);
}

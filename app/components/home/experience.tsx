import { experiences } from "@/app/data/profile";
import { chipClass, sectionClass, sectionTitleClass } from "./styles";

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

			<ol className="mt-10 border-l border-zinc-800">
				{experiences.map((job) => (
					<li
						key={`${job.company}-${job.start.iso}`}
						className="relative pb-14 pl-8 last:pb-0 sm:pl-10"
					>
						<span
							aria-hidden="true"
							className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border ${
								job.end
									? "border-zinc-600 bg-black"
									: "border-zinc-200 bg-zinc-200"
							}`}
						/>
						<p className="text-sm text-zinc-500">
							<time dateTime={job.start.iso}>{job.start.label}</time>
							{" – "}
							{job.end ? (
								<time dateTime={job.end.iso}>{job.end.label}</time>
							) : (
								"Present"
							)}
						</p>
						<h3 className="mt-1 text-lg font-semibold text-zinc-100">
							{job.role}
						</h3>
						<p className="text-sm text-zinc-400">
							{job.company}, {job.location}
						</p>

						<ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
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

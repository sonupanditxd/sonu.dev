import { education } from "@/app/data/profile";
import { sectionTitleClass } from "./styles";

export function Education() {
	return (
		<section
			id="education"
			aria-labelledby="education-title"
			className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 pt-16 lg:px-8"
		>
			<h2 id="education-title" className={sectionTitleClass}>
				Education
			</h2>
			<p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
				<span className="text-zinc-950 dark:text-zinc-100">
					{education.degree}
				</span>
				, {education.school} ({education.grade})
			</p>
		</section>
	);
}

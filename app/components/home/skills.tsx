import { skills, skillsNote } from "@/app/data/profile";
import { bodyText, chipClass, sectionClass, sectionTitleClass } from "./styles";

export function Skills() {
	return (
		<section
			id="skills"
			aria-labelledby="skills-title"
			className={sectionClass}
		>
			<h2 id="skills-title" className={sectionTitleClass}>
				Skills
			</h2>
			<ul className="mt-8 flex flex-wrap gap-2">
				{skills.map((skill) => (
					<li key={skill} className={chipClass}>
						{skill}
					</li>
				))}
			</ul>
			<p className={`mt-6 max-w-2xl text-lg leading-relaxed ${bodyText}`}>
				<span className="text-zinc-900 dark:text-zinc-100">
					{skillsNote.lead}
				</span>{" "}
				{skillsNote.body}
			</p>
		</section>
	);
}

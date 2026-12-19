import { skills } from "@/app/data/profile";
import { chipClass, sectionClass, sectionTitleClass } from "./styles";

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
		</section>
	);
}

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
			<dl className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800/80 dark:border-zinc-800/80">
				{skills.map((group) => (
					<div
						key={group.category}
						className="grid gap-3 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
					>
						<dt className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
							{group.category}
						</dt>
						<dd>
							<ul className="flex flex-wrap gap-2">
								{group.skills.map((skill) => (
									<li key={skill} className={chipClass}>
										{skill}
									</li>
								))}
							</ul>
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}

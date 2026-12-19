import { ArrowDown, ArrowRight } from "lucide-react";
import { steps } from "@/app/data/profile";
import { bodyText, sectionClass, sectionTitleClass } from "./styles";

export function HowIWork() {
	return (
		<section
			id="how-i-work"
			aria-labelledby="how-i-work-title"
			className={sectionClass}
		>
			<h2 id="how-i-work-title" className={sectionTitleClass}>
				How I work
			</h2>
			<ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-12">
				{steps.map((step, i) => (
					<li key={step.number} className="relative">
						<p
							aria-hidden="true"
							className="font-mono text-sm tabular-nums text-emerald-700 dark:text-emerald-400"
						>
							{step.number}
						</p>
						<h3 className="mt-2 text-xl text-zinc-950 dark:text-zinc-50">
							<span className="sr-only">Step {Number(step.number)}: </span>
							{step.title}
						</h3>
						<p className={`mt-2 leading-relaxed ${bodyText}`}>{step.body}</p>
						{i < steps.length - 1 ? (
							<>
								<ArrowRight
									aria-hidden="true"
									className="absolute -right-[2.125rem] top-7 hidden h-5 w-5 text-zinc-400 md:block dark:text-zinc-600"
								/>
								<ArrowDown
									aria-hidden="true"
									className="mt-6 h-5 w-5 text-zinc-400 md:hidden dark:text-zinc-600"
								/>
							</>
						) : null}
					</li>
				))}
			</ol>
		</section>
	);
}

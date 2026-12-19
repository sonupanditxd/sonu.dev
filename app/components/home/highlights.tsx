import { highlights } from "@/app/data/profile";
import { sectionClass, sectionTitleClass } from "./styles";

export function Highlights() {
	return (
		<section
			id="highlights"
			aria-labelledby="highlights-title"
			className={sectionClass}
		>
			<h2 id="highlights-title" className={sectionTitleClass}>
				Highlights
			</h2>
			<dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 lg:grid-cols-4">
				{highlights.map((item) => (
					<div
						key={item.label}
						className="flex flex-col bg-white dark:bg-black p-5 sm:p-6"
					>
						<dt className="order-2 mt-1 text-sm text-zinc-800 dark:text-zinc-300">
							{item.label}
							<span className="mt-1 block text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
								{item.detail}
							</span>
						</dt>
						<dd className="order-1 text-3xl font-semibold tracking-tight sm:text-4xl text-zinc-950 dark:text-zinc-50">
							{item.value}
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}

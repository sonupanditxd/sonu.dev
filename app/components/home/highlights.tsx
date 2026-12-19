import { highlights } from "@/app/data/profile";
import { sectionTitleClass } from "./styles";

export function Highlights() {
	return (
		<section
			id="highlights"
			aria-labelledby="highlights-title"
			className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 lg:px-8"
		>
			<h2 id="highlights-title" className={sectionTitleClass}>
				Highlights
			</h2>
			<dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
				{highlights.map((item) => (
					<div key={item.label} className="flex flex-col bg-black p-6">
						<dt className="order-2 mt-1 text-sm text-zinc-300">
							{item.label}
							<span className="mt-1 block text-xs leading-relaxed text-zinc-500">
								{item.detail}
							</span>
						</dt>
						<dd className="order-1 font-display text-4xl tracking-tight text-zinc-50 tabular-nums">
							{item.value}
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}

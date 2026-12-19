import Image from "next/image";
import { education, highlights, profile } from "@/app/data/profile";
import { sectionClass, sectionTitleClass } from "./styles";

export function About() {
	return (
		<section id="about" aria-labelledby="about-title" className={sectionClass}>
			<div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-16">
				<div>
					<h2 id="about-title" className={sectionTitleClass}>
						About
					</h2>
					<div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-zinc-400">
						{profile.summary.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</div>

				<aside aria-label="At a glance" className="md:pt-14">
					<Image
						src={profile.photo.src}
						alt={profile.photo.alt}
						width={480}
						height={480}
						sizes="(min-width: 768px) 15rem, 12rem"
						className="aspect-square w-48 rounded-xl border border-zinc-800 object-cover md:w-full"
					/>
					<dl className="mt-8 space-y-4 text-sm">
						{highlights.map((item) => (
							<div key={item.label}>
								<dt className="text-zinc-500">{item.label}</dt>
								<dd className="font-medium text-zinc-100">{item.value}</dd>
							</div>
						))}
						<div>
							<dt className="text-zinc-500">Education</dt>
							<dd className="text-zinc-100">
								{education.degree}, {education.school} ({education.grade})
							</dd>
						</div>
						<div>
							<dt className="text-zinc-500">Based in</dt>
							<dd className="text-zinc-100">{profile.location}</dd>
						</div>
					</dl>
				</aside>
			</div>
		</section>
	);
}

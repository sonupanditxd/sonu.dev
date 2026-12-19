import Image from "next/image";
import { profile } from "@/app/data/profile";
import { sectionClass, sectionTitleClass } from "./styles";

export function About() {
	return (
		<section id="about" aria-labelledby="about-title" className={sectionClass}>
			<div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-16">
				<div>
					<h2 id="about-title" className={sectionTitleClass}>
						About
					</h2>
					<p className="mt-6 max-w-prose text-base leading-relaxed text-zinc-400 sm:text-lg sm:leading-relaxed">
						{profile.about}
					</p>
				</div>
				<Image
					src={profile.photo.src}
					alt={profile.photo.alt}
					width={480}
					height={480}
					sizes="(min-width: 768px) 15rem, 12rem"
					className="row-start-1 aspect-square w-48 rounded-xl border border-zinc-800 object-cover md:row-auto md:mt-14 md:w-full"
				/>
			</div>
		</section>
	);
}

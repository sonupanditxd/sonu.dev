import { Navigation } from "./components/nav";
import { Hero } from "./components/home/hero";
import { About } from "./components/home/about";
import { Experience } from "./components/home/experience";
import { Highlights } from "./components/home/highlights";
import { Skills } from "./components/home/skills";
import { Education } from "./components/home/education";
import { ContactCard } from "./components/home/contact-card";
import { WhatIDo } from "./components/home/what-i-do";
import { HowIWork } from "./components/home/how-i-work";
import { Footer } from "./components/home/footer";
import { PersonJsonLd } from "./components/home/person-json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
	alternates: { canonical: "/" },
};

export default function Home() {
	return (
		<>
			<PersonJsonLd />
			<a
				href="#main"
				className="sr-only rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white focus:not-sr-only dark:bg-zinc-100 dark:text-zinc-950 focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
			>
				Skip to content
			</a>
			<Navigation />
			<main id="main" className="pb-20 sm:pb-24">
				<Hero />
				<About />
				<WhatIDo />
				<HowIWork />
				<Highlights />
				<Experience />
				<Skills />
				<Education />
				<ContactCard />
			</main>
			<Footer />
		</>
	);
}

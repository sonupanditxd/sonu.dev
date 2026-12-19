import { Navigation } from "./components/nav";
import { Hero } from "./components/home/hero";
import { About } from "./components/home/about";
import { Experience } from "./components/home/experience";
import { Skills } from "./components/home/skills";
import { ContactCta } from "./components/home/contact-cta";
import { Footer } from "./components/home/footer";

export default function Home() {
	return (
		<>
			<Navigation />
			<main id="main">
				<Hero />
				<About />
				<Experience />
				<Skills />
				<ContactCta />
			</main>
			<Footer />
		</>
	);
}

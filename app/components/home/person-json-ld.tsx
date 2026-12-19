import { education, profile } from "@/app/data/profile";

export function PersonJsonLd() {
	const data = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: profile.name,
		url: profile.siteUrl,
		image: `${profile.siteUrl}${profile.photo.src}`,
		description: profile.description,
		jobTitle: profile.currentRole.title,
		worksFor: { "@type": "Organization", name: profile.currentRole.company },
		alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
		sameAs: profile.socials
			.filter((s) => s.href.startsWith("https://"))
			.map((s) => s.href),
	};

	return (
		<script
			type="application/ld+json"
			// Escape "<" so the JSON can never close the script tag early.
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(data).replace(/</g, "\\u003c"),
			}}
		/>
	);
}

import { education, profile } from "@/app/data/profile";

/** True once the owner has replaced a "[PLACEHOLDER]" value. */
const isFilled = (value: string) => !/^\[.*\]$/.test(value.trim());

export function PersonJsonLd() {
	const data = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: profile.name,
		url: profile.siteUrl,
		image: `${profile.siteUrl}${profile.photo.src}`,
		description: profile.positioning,
		...(isFilled(profile.currentRole) ? { jobTitle: profile.currentRole } : {}),
		...(isFilled(profile.company)
			? { worksFor: { "@type": "Organization", name: profile.company } }
			: {}),
		homeLocation: { "@type": "Place", name: profile.location },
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

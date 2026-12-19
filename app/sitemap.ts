import type { MetadataRoute } from "next";
import { allProjects } from "contentlayer/generated";
import { profile } from "./data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
	const base = profile.siteUrl;

	const pages: MetadataRoute.Sitemap = ["", "/projects", "/contact"].map(
		(path) => ({ url: `${base}${path}` }),
	);

	const projects: MetadataRoute.Sitemap = allProjects
		.filter((p) => p.published)
		.map((p) => ({
			url: `${base}/projects/${p.slug}`,
			...(p.date ? { lastModified: new Date(p.date) } : {}),
		}));

	return [...pages, ...projects];
}

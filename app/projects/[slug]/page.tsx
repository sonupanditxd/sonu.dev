import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import { Mdx } from "@/app/components/mdx";
import { profile } from "@/app/data/profile";
import { Header } from "./header";
import "./mdx.css";
import { ReportView } from "./view";
import { Redis } from "@upstash/redis";

export const revalidate = 60;

type Props = {
	params: {
		slug: string;
	};
};

const redisConfigured = Boolean(
	process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
);
const redis = Redis.fromEnv();

export async function generateStaticParams(): Promise<Props["params"][]> {
	return allProjects
		.filter((p) => p.published)
		.map((p) => ({
			slug: p.slug,
		}));
}

/** Only published projects have public pages; anything else is a 404. */
function findPublished(slug: string) {
	return allProjects.find((p) => p.slug === slug && p.published);
}

export function generateMetadata({ params }: Props): Metadata {
	const project = findPublished(params.slug);
	if (!project) return {};
	return {
		// Absolute: the projects layout's string title stops the root template.
		title: { absolute: `${project.title} | ${profile.name}` },
		description: project.description,
		alternates: { canonical: `/projects/${project.slug}` },
	};
}

export default async function PostPage({ params }: Props) {
	const slug = params?.slug;
	const project = findPublished(slug);

	if (!project) {
		notFound();
	}

	// Skip Redis when it isn't configured (e.g. local builds) and show 0 views.
	const views = redisConfigured
		? (await redis.get<number>(["pageviews", "projects", slug].join(":"))) ?? 0
		: 0;

	return (
		<div className="bg-zinc-50 min-h-screen dark:bg-zinc-950">
			<Header project={project} views={views} />
			<ReportView slug={project.slug} />

			<article className="px-4 py-12 mx-auto prose prose-zinc prose-quoteless dark:prose-invert">
				<Mdx code={project.body.code} />
			</article>
		</div>
	);
}

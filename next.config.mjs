import { withContentlayer } from "next-contentlayer";

/** @type {import('next').NextConfig} */
const nextConfig = {
	pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
	experimental: {
		mdxRs: true,
	},
	async redirects() {
		// Routes removed in the portfolio simplification; their content now
		// lives on the home page.
		return [
			{ source: "/blogs", destination: "/", permanent: true },
			{ source: "/blogs/:path*", destination: "/", permanent: true },
			{ source: "/experience", destination: "/", permanent: true },
			{ source: "/skills", destination: "/", permanent: true },
			{ source: "/resume", destination: "/", permanent: true },
		];
	},
};

export default withContentlayer(nextConfig);

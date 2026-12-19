import "../global.css";
// Code-block styles for project write-ups. Loaded globally (rules are scoped to
// rehype-pretty-code attributes) so prefetching a project page never preloads
// a stylesheet the current page does not use.
import "./projects/[slug]/mdx.css";
import { Inter } from "@next/font/google";
import LocalFont from "@next/font/local";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";
import { ThemeProvider } from "./components/theme-provider";
import { profile } from "./data/profile";

const title = `${profile.name} — Software Engineer (Frappe / ERPNext)`;
const description = `${profile.headline}. ${profile.currentRole.title} at ${profile.currentRole.company}.`;

export const metadata: Metadata = {
	metadataBase: new URL(profile.siteUrl),
	title: {
		default: title,
		template: `%s | ${profile.name}`,
	},
	description,
	openGraph: {
		title,
		description,
		siteName: profile.name,
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: title,
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		creator: profile.twitterHandle,
		images: ["/og.png"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#fafafa" },
		{ media: "(prefers-color-scheme: dark)", color: "#000000" },
	],
	icons: {
		shortcut: "/favicon.png",
	},
};

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

const calSans = LocalFont({
	src: "../public/fonts/CalSans-SemiBold.ttf",
	variable: "--font-calsans",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			className={[inter.variable, calSans.variable].join(" ")}
			suppressHydrationWarning
		>
			<body
				className={`bg-zinc-50 text-zinc-900 antialiased dark:bg-black dark:text-zinc-100 ${
					process.env.NODE_ENV === "development" ? "debug-screens" : ""
				}`}
			>
				<ThemeProvider>{children}</ThemeProvider>
				<Analytics />
			</body>
		</html>
	);
}

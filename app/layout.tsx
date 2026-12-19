import "../global.css";
// Code-block styles for project write-ups. Loaded globally (rules are scoped to
// rehype-pretty-code attributes) so prefetching a project page never preloads
// a stylesheet the current page does not use.
import "./projects/[slug]/mdx.css";
import {
	Inter,
	JetBrains_Mono,
	Libre_Baskerville,
	Neuton,
} from "next/font/google";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";
import { ThemeProvider } from "./components/theme-provider";
import { profile } from "./data/profile";

const title = `${profile.name} — Software Developer`;
const description = profile.description;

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
		{ media: "(prefers-color-scheme: light)", color: "#fffce7" },
		{ media: "(prefers-color-scheme: dark)", color: "#141414" },
	],
	icons: {
		shortcut: "/favicon.png",
	},
};

// Neuton for body text, Libre Baskerville for the name and headings,
// JetBrains Mono for code-like details and Inter for the experience
// designations. All self-hosted by next/font.
const text = Neuton({
	subsets: ["latin"],
	weight: ["400", "700"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-text",
});

const inter = Inter({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-inter",
});

const serif = Libre_Baskerville({
	subsets: ["latin"],
	weight: ["400", "700"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-serif",
});

const mono = JetBrains_Mono({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-mono",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			className={[
				text.variable,
				inter.variable,
				serif.variable,
				mono.variable,
			].join(" ")}
			suppressHydrationWarning
		>
			<body
				className={`bg-paper text-zinc-900 antialiased dark:bg-night dark:text-zinc-200 ${
					process.env.NODE_ENV === "development" ? "debug-screens" : ""
				}`}
			>
				<ThemeProvider>{children}</ThemeProvider>
				<Analytics />
			</body>
		</html>
	);
}

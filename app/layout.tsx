import "../global.css";
import { Inter } from "@next/font/google";
import LocalFont from "@next/font/local";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";
import { profile } from "./data/profile";

const title = `${profile.name} - ${profile.currentRole}`;
const description =
	"Sonu Kumar builds applied-AI and backend systems: RAG-based knowledge platforms, FastAPI microservices and enterprise ERP for government PSU clients.";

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
				alt: `${profile.name}: applied-AI and backend systems`,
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
		<html lang="en" className={[inter.variable, calSans.variable].join(" ")}>
			<head>
				<Analytics />
			</head>
			<body
				className={`bg-black ${
					process.env.NODE_ENV === "development" ? "debug-screens" : ""
				}`}
			>
				{children}
			</body>
		</html>
	);
}

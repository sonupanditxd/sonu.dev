import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Contact",
	description: "How to reach Sonu Kumar: email, GitHub, LinkedIn and X.",
	alternates: { canonical: "/contact" },
};

export default function ContactLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}

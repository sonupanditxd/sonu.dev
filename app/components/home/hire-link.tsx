"use client";

import type { MouseEvent, ReactNode } from "react";

/**
 * Link to the contact card at the bottom of the home page. It works as a plain
 * anchor without JavaScript; with it, the scroll is smooth unless the visitor
 * prefers reduced motion. Smooth scrolling is scoped to this link so page
 * navigations elsewhere keep their instant scroll.
 */
export function HireLink({
	className,
	children,
}: { className?: string; children: ReactNode }) {
	function onClick(event: MouseEvent<HTMLAnchorElement>) {
		const target = document.getElementById("contact");
		if (!target) return;
		event.preventDefault();
		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		target.scrollIntoView({
			behavior: reduce ? "auto" : "smooth",
			block: "start",
		});
		history.replaceState(null, "", "#contact");
		// Move focus for keyboard and screen reader users without a second jump.
		target.focus({ preventScroll: true });
	}

	return (
		<a href="#contact" onClick={onClick} className={className}>
			{children}
		</a>
	);
}

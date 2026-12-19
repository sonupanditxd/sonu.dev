"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
	{ href: "/", label: "Home" },
	{ href: "/projects", label: "Projects" },
	{ href: "/contact", label: "Contact" },
] as const;

const focusRing =
	"rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-zinc-200 dark:focus-visible:ring-offset-black";

function isActive(pathname: string | null, href: string): boolean {
	if (!pathname) return false;
	return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export const Navigation: React.FC = () => {
	const ref = useRef<HTMLElement>(null);
	const pathname = usePathname();
	const [isIntersecting, setIntersecting] = useState(true);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		if (!ref.current) return;
		const observer = new IntersectionObserver(([entry]) =>
			setIntersecting(entry.isIntersecting),
		);

		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	// Close the mobile menu with Escape.
	useEffect(() => {
		if (!menuOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMenuOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [menuOpen]);

	return (
		<header ref={ref}>
			<div
				className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur duration-200 ${
					isIntersecting && !menuOpen
						? "border-transparent bg-zinc-900/0"
						: "border-zinc-200 bg-zinc-50/85 dark:border-zinc-800 dark:bg-zinc-900/80"
				}`}
			>
				<nav
					aria-label="Main"
					className="container mx-auto flex items-center justify-between p-6"
				>
					<Link
						href="/"
						className={`font-display text-lg text-zinc-950 duration-200 hover:text-zinc-700 dark:text-zinc-100 dark:hover:text-white ${focusRing}`}
					>
						Sonu Kumar
					</Link>

					{/* Desktop links */}
					<ul className="hidden items-center gap-8 md:flex">
						{navLinks.map((link) => {
							const active = isActive(pathname, link.href);
							return (
								<li key={link.href}>
									<Link
										href={link.href}
										aria-current={active ? "page" : undefined}
										className={`duration-200 hover:text-zinc-950 dark:hover:text-zinc-100 ${
											active
												? "text-zinc-950 dark:text-zinc-100"
												: "text-zinc-600 dark:text-zinc-400"
										} ${focusRing}`}
									>
										{link.label}
									</Link>
								</li>
							);
						})}
						<li>
							<ThemeToggle />
						</li>
					</ul>

					{/* Mobile: theme toggle and menu button */}
					<div className="flex items-center gap-2 md:hidden">
						<ThemeToggle />
						<button
							type="button"
							className={`p-1 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100 ${focusRing}`}
							aria-label={menuOpen ? "Close menu" : "Open menu"}
							aria-expanded={menuOpen}
							aria-controls="mobile-menu"
							onClick={() => setMenuOpen((open) => !open)}
						>
							{menuOpen ? (
								<X aria-hidden="true" className="h-6 w-6" />
							) : (
								<Menu aria-hidden="true" className="h-6 w-6" />
							)}
						</button>
					</div>
				</nav>

				{/* Mobile dropdown */}
				{menuOpen && (
					<ul
						id="mobile-menu"
						className="flex flex-col gap-1 px-4 pb-6 md:hidden"
					>
						{navLinks.map((link) => {
							const active = isActive(pathname, link.href);
							return (
								<li key={link.href}>
									<Link
										href={link.href}
										aria-current={active ? "page" : undefined}
										className={`block px-2 py-2 duration-200 hover:text-zinc-950 dark:hover:text-zinc-100 ${
											active
												? "text-zinc-950 dark:text-zinc-100"
												: "text-zinc-600 dark:text-zinc-400"
										} ${focusRing}`}
										onClick={() => setMenuOpen(false)}
									>
										{link.label}
									</Link>
								</li>
							);
						})}
					</ul>
				)}
			</div>
		</header>
	);
};

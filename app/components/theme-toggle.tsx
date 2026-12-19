"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/**
 * Switches between light and dark. Icons and labels swap with `dark:` classes,
 * so server and client markup match and there is no hydration mismatch.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
	const { resolvedTheme, setTheme } = useTheme();

	return (
		<button
			type="button"
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
			className={`inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-600 transition-colors duration-200 hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white dark:focus-visible:ring-zinc-200 dark:focus-visible:ring-offset-black ${className}`}
		>
			<Moon aria-hidden="true" className="h-5 w-5 dark:hidden" />
			<Sun aria-hidden="true" className="hidden h-5 w-5 dark:block" />
			<span className="sr-only dark:hidden">Switch to dark theme</span>
			<span className="sr-only hidden dark:inline">Switch to light theme</span>
		</button>
	);
}

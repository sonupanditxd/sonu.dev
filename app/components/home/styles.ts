// Shared class names for the home page. Kept as plain strings so the
// components stay server components and Tailwind can see every class.
// Light: "paper and graphite" (zinc-50 page, white surfaces, zinc-950 ink).
// Dark: the original black and zinc look.

export const focusRing =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-zinc-200 dark:focus-visible:ring-offset-black";

const buttonBase = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${focusRing}`;

const variants = {
	primary:
		"bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white",
	secondary:
		"border border-zinc-300 text-zinc-900 hover:border-zinc-500 hover:bg-white dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-400 dark:hover:bg-zinc-900",
	ghost:
		"text-zinc-700 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100",
} as const;

export function buttonClass(variant: keyof typeof variants): string {
	return `${buttonBase} ${variants[variant]}`;
}

export const linkClass = `rounded-sm underline decoration-zinc-400 underline-offset-4 transition-colors duration-200 hover:text-zinc-950 hover:decoration-zinc-700 dark:decoration-zinc-600 dark:hover:text-zinc-100 dark:hover:decoration-zinc-300 ${focusRing}`;

export const sectionClass =
	"mx-auto w-full max-w-5xl scroll-mt-24 px-6 pt-20 lg:px-8 sm:pt-24";

export const sectionTitleClass =
	"font-display text-2xl tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-100";

/** Body copy colour: AA on both backgrounds (zinc-600 on zinc-50, zinc-400 on black). */
export const bodyText = "text-zinc-600 dark:text-zinc-400";

export const chipClass =
	"rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300";

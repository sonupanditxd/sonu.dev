// Shared class names for the home page. Kept as plain strings so the
// components stay server components and Tailwind can see every class.

const focusRing =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-200 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const buttonBase = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${focusRing}`;

const variants = {
	primary: "bg-zinc-100 text-zinc-950 hover:bg-white",
	secondary:
		"border border-zinc-700 text-zinc-100 hover:border-zinc-400 hover:bg-zinc-900",
	ghost: "text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100",
} as const;

export function buttonClass(variant: keyof typeof variants): string {
	return `${buttonBase} ${variants[variant]}`;
}

export const linkClass = `rounded-sm underline decoration-zinc-600 underline-offset-4 transition-colors duration-200 hover:text-zinc-100 hover:decoration-zinc-300 ${focusRing}`;

export const sectionClass =
	"mx-auto w-full max-w-5xl scroll-mt-24 px-6 pt-20 lg:px-8 sm:pt-24";

export const sectionTitleClass =
	"font-display text-2xl tracking-tight text-zinc-100 sm:text-3xl";

export const chipClass =
	"rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-xs text-zinc-300";

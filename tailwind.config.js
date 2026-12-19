const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: "class",
	content: [
		"./app/**/*.{js,ts,jsx,tsx}",
		"./mdx-components.tsx",
		"content/**/*.mdx",
	],

	theme: {
		extend: {
			typography: {
				DEFAULT: {
					css: {
						"code::before": {
							content: '""',
						},
						"code::after": {
							content: '""',
						},
					},
				},
				quoteless: {
					css: {
						"blockquote p:first-of-type::before": { content: "none" },
						"blockquote p:first-of-type::after": { content: "none" },
					},
				},
			},
			fontFamily: {
				sans: ["var(--font-text)", ...defaultTheme.fontFamily.serif],
				inter: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
				display: ["var(--font-serif)", ...defaultTheme.fontFamily.serif],
				serif: ["var(--font-serif)", ...defaultTheme.fontFamily.serif],
				mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
			},
			colors: {
				// Page backgrounds: warm paper in light mode, soft charcoal in dark
				// mode, both gentler than pure white and black.
				paper: "#fffce7",
				night: "#141414",
			},
			backgroundImage: {
				"gradient-radial":
					"radial-gradient(50% 50% at 50% 50%, var(--tw-gradient-stops))",
			},
			animation: {
				"hero-in": "hero-in 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
			},
			keyframes: {
				"hero-in": {
					"0%": { opacity: "0", transform: "translateY(12px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
			},
		},
	},
	plugins: [
		require("@tailwindcss/typography"),
		require("tailwindcss-debug-screens"),
	],
};

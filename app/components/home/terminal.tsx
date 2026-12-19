import { Fragment, type ReactNode } from "react";
import { profile } from "@/app/data/profile";

type JsonValue = string | number | boolean | string[];

// Dark in both themes. Colours are checked for AA on zinc-950.
const tone = {
	key: "text-zinc-100",
	string: "text-amber-300",
	number: "text-sky-400",
	boolean: "text-emerald-400",
	punct: "text-zinc-400",
};

const data: [string, JsonValue][] = [
	["name", profile.name],
	["role", profile.currentRole.title],
	["based", profile.based],
	["years", profile.years],
	["stack", profile.stack],
	["delivers", profile.delivers],
	["open_to_work", true],
];

function Scalar({ value }: { value: string | number | boolean }) {
	if (typeof value === "string") {
		return <span className={tone.string}>&quot;{value}&quot;</span>;
	}
	return (
		<span className={typeof value === "number" ? tone.number : tone.boolean}>
			{String(value)}
		</span>
	);
}

/**
 * Arrays stay on one line where the card is wide (stacked, `sm` to `lg`).
 * On phones and in the two-column layout each item gets its own line: the
 * breaks sit in spans that are hidden (and not copied) where arrays are inline.
 */
function List({ items }: { items: string[] }) {
	const narrowBreak = (indent: string) => (
		<span className="sm:hidden lg:inline">{`\n${indent}`}</span>
	);
	return (
		<>
			<span className={tone.punct}>[</span>
			{items.map((item, i) => (
				<Fragment key={item}>
					{i === 0 ? narrowBreak("    ") : null}
					<Scalar value={item} />
					{i < items.length - 1 ? (
						<>
							<span className={tone.punct}>,</span>
							{narrowBreak("    ")}
							<span className="hidden sm:inline lg:hidden"> </span>
						</>
					) : (
						narrowBreak("  ")
					)}
				</Fragment>
			))}
			<span className={tone.punct}>]</span>
		</>
	);
}

export function Terminal() {
	const lines: ReactNode[] = data.map(([key, value], i) => (
		<Fragment key={key}>
			{"  "}
			<span className={tone.key}>&quot;{key}&quot;</span>
			<span className={tone.punct}>: </span>
			{Array.isArray(value) ? <List items={value} /> : <Scalar value={value} />}
			{i < data.length - 1 ? <span className={tone.punct}>,</span> : null}
			{"\n"}
		</Fragment>
	));

	return (
		<figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl shadow-zinc-900/20 dark:shadow-black/60">
			<div
				aria-hidden="true"
				className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3"
			>
				<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
				<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
				<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
				<span className="ml-2 font-mono text-xs text-zinc-400">
					profile.json
				</span>
			</div>
			<figcaption className="sr-only">
				Profile summary as a JSON file
			</figcaption>
			<pre className="whitespace-pre p-5 font-mono text-[12.5px] leading-relaxed text-zinc-300 sm:p-6 sm:text-[13px]">
				<code>
					<span className="text-emerald-400">~/sonu</span>
					<span className={tone.punct}> $ </span>
					<span className="text-zinc-100">cat profile.json</span>
					{"\n"}
					<span className={tone.punct}>{"{"}</span>
					{"\n"}
					{lines}
					<span className={tone.punct}>{"}"}</span>
				</code>
			</pre>
		</figure>
	);
}

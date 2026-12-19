"use client";

import { useEffect, useState } from "react";
import type { HoursSlot } from "@/app/data/profile";

const IST_OFFSET_MINUTES = -330; // getTimezoneOffset() for UTC+5:30
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/**
 * Converts the freelance hours (given in IST) to the visitor's time zone, one
 * line per block, e.g. "Fri – Sat   11:30 PM – 9:30 AM EST" for the weekend
 * block seen from New York. Renders nothing on the server and on the first
 * client render, so there is no hydration mismatch; hidden for visitors
 * already on IST.
 */
export function LocalHours({
	slots,
	className,
}: { slots: HoursSlot[]; className?: string }) {
	const [lines, setLines] = useState<string[] | null>(null);

	useEffect(() => {
		const now = new Date();
		if (now.getTimezoneOffset() === IST_OFFSET_MINUTES) return;

		// Midnight IST at the start of this week's Monday. Using the current week
		// keeps daylight saving time correct for the visitor's zone.
		const daysSinceMonday = (now.getUTCDay() + 6) % 7;
		const mondayIst =
			Date.UTC(
				now.getUTCFullYear(),
				now.getUTCMonth(),
				now.getUTCDate() - daysSinceMonday,
			) +
			IST_OFFSET_MINUTES * 60 * 1000;

		const day = new Intl.DateTimeFormat("en-US", { weekday: "short" });
		const time = new Intl.DateTimeFormat("en-US", {
			hour: "numeric",
			minute: "2-digit",
		});
		const zoneOf = (date: Date) =>
			new Intl.DateTimeFormat("en-US", { timeZoneName: "short" })
				.formatToParts(date)
				.find((part) => part.type === "timeZoneName")?.value ?? "";

		setLines(
			slots.map((slot) => {
				const startOf = (weekday: number) =>
					new Date(
						mondayIst +
							weekday * DAY +
							(slot.start.hour * 60 + slot.start.minute) * 60 * 1000,
					);
				const first = startOf(slot.firstDay);
				const last = startOf(slot.lastDay);
				const end = new Date(first.getTime() + slot.length * HOUR);
				return `${day.format(first)} – ${day.format(last)}   ${time.format(
					first,
				)} – ${time.format(end)} ${zoneOf(end)}`.trim();
			}),
		);
	}, [slots]);

	if (!lines) return null;
	return (
		<div className={className}>
			<p className="text-zinc-400">your time:</p>
			{lines.map((line) => (
				<p key={line} className="whitespace-pre-wrap">
					{line}
				</p>
			))}
		</div>
	);
}

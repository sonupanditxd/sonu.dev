"use client";

import { useEffect, useState } from "react";

const IST_OFFSET_MINUTES = -330; // getTimezoneOffset() for UTC+5:30
const SHIFT_HOURS = 13; // 8:00 PM to 9:00 AM

/**
 * Converts the freelance hours (Mon – Fri, 8:00 PM – 9:00 AM IST) to the
 * visitor's time zone. Renders nothing on the server and on the first client
 * render, so there is no hydration mismatch; hidden for visitors already on IST.
 */
export function LocalHours({ className }: { className?: string }) {
	const [text, setText] = useState<string | null>(null);

	useEffect(() => {
		const now = new Date();
		if (now.getTimezoneOffset() === IST_OFFSET_MINUTES) return;

		// Monday 8:00 PM IST of the current week is Monday 14:30 UTC. Using this
		// week keeps daylight saving time correct for the visitor's zone.
		const daysSinceMonday = (now.getUTCDay() + 6) % 7;
		const monday = Date.UTC(
			now.getUTCFullYear(),
			now.getUTCMonth(),
			now.getUTCDate() - daysSinceMonday,
			14,
			30,
		);
		const firstStart = new Date(monday);
		const lastStart = new Date(monday + 4 * 24 * 60 * 60 * 1000);
		const firstEnd = new Date(monday + SHIFT_HOURS * 60 * 60 * 1000);

		const day = new Intl.DateTimeFormat("en-US", { weekday: "short" });
		const time = new Intl.DateTimeFormat("en-US", {
			hour: "numeric",
			minute: "2-digit",
		});
		const zone =
			new Intl.DateTimeFormat("en-US", { timeZoneName: "short" })
				.formatToParts(firstEnd)
				.find((part) => part.type === "timeZoneName")?.value ?? "";

		setText(
			`${day.format(firstStart)} – ${day.format(lastStart)}   ${time.format(
				firstStart,
			)} – ${time.format(firstEnd)} ${zone}`.trim(),
		);
	}, []);

	if (!text) return null;
	return (
		<p className={className}>
			<span className="text-zinc-400">your time: </span>
			{text}
		</p>
	);
}

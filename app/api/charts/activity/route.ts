import data from "@/data/github.json";

export function GET() {
	const { totals, overview } = data;

	const metrics = [
		{ label: "Commits", value: totals.commits.toLocaleString() },
		{ label: "PRs Merged", value: totals.prsMerged.toLocaleString() },
		{ label: "Issues", value: totals.issues.toLocaleString() },
		{ label: "Repos", value: totals.repos.toLocaleString() },
		{
			label: "Developers",
			value: `${overview.developers.count}+`,
		},
	];

	const width = 838;
	const height = 128;
	const colWidth = width / metrics.length;

	const metricsSvg = metrics
		.map((m, i) => {
			const x = colWidth * i + colWidth / 2;
			return `
			<text class="text-value" x="${x}" y="52" text-anchor="middle" font-size="28" font-weight="700">${m.value}</text>
			<text class="text-label" x="${x}" y="80" text-anchor="middle" font-size="13" font-weight="500">${m.label}</text>`;
		})
		.join("");

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>x402 Ecosystem Activity: ${totals.commits.toLocaleString()} commits, ${totals.prsMerged.toLocaleString()} PRs merged, ${totals.issues.toLocaleString()} issues, ${totals.repos.toLocaleString()} repos, ${overview.developers.count}+ developers</title>
<style>
	.bg { fill: #f7f7f4; }
	.border { stroke: #26251e33; }
	.text-value { fill: #26251e; font-family: system-ui, -apple-system, sans-serif; }
	.text-label { fill: #26251e99; font-family: system-ui, -apple-system, sans-serif; }
	.divider { stroke: #26251e1a; }
	@media (prefers-color-scheme: dark) {
		.bg { fill: #14120b; }
		.border { stroke: #edecec1a; }
		.text-value { fill: #edecec; }
		.text-label { fill: #edecec99; }
		.divider { stroke: #edecec1a; }
	}
</style>
<rect class="bg" x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="6"/>
<rect class="border" x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="6" fill="none" stroke-width="1"/>
<text class="text-label" x="${width / 2}" y="20" text-anchor="middle" font-size="11" font-weight="600" letter-spacing="0.5">x402 ECOSYSTEM — FEB 2025 – JAN 2026</text>
${metricsSvg}
${metrics
	.slice(1)
	.map((_, i) => {
		const x = colWidth * (i + 1);
		return `<line class="divider" x1="${x}" y1="30" x2="${x}" y2="96" stroke-width="1"/>`;
	})
	.join("")}
</svg>`;

	return new Response(svg, {
		headers: {
			"Content-Type": "image/svg+xml",
			"Cache-Control": "public, max-age=43200, s-maxage=43200",
		},
	});
}

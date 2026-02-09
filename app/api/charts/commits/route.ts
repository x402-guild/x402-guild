import data from "@/data/github.json";

export function GET() {
	const { monthly, totals } = data;

	const width = 838;
	const height = 200;
	const padLeft = 50;
	const padRight = 20;
	const padTop = 30;
	const padBottom = 40;
	const chartW = width - padLeft - padRight;
	const chartH = height - padTop - padBottom;

	const maxCommits = totals.peakCommits;
	const peakIndex = monthly.findIndex(
		(m: { commits: number }) => m.commits === maxCommits,
	);

	const points = monthly.map(
		(m: { commits: number; month: string }, i: number) => {
			const x = padLeft + (i / (monthly.length - 1)) * chartW;
			const y = padTop + chartH - (m.commits / maxCommits) * chartH;
			return { x, y, commits: m.commits, month: m.month };
		},
	);

	const linePath = points
		.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`)
		.join(" ");

	const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)},${padTop + chartH} L ${points[0].x.toFixed(1)},${padTop + chartH} Z`;

	const labels = points.map((p) => {
		const label = p.month.replace(" 20", " '");
		return `<text class="text-axis" x="${p.x.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="10">${label}</text>`;
	});

	const yTicks = [0, 1000, 2000, 3000, maxCommits].map((v) => {
		const y = padTop + chartH - (v / maxCommits) * chartH;
		return `
		<text class="text-axis" x="${padLeft - 8}" y="${y + 4}" text-anchor="end" font-size="10">${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}</text>
		<line class="grid" x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke-width="1"/>`;
	});

	const peak = points[peakIndex];

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>Monthly commits from ${monthly[0].month} to ${monthly[monthly.length - 1].month}. Peak: ${maxCommits.toLocaleString()} in ${totals.peakMonth}.</title>
<defs>
	<linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
		<stop offset="0%" class="grad-start"/>
		<stop offset="100%" class="grad-end"/>
	</linearGradient>
</defs>
<style>
	.bg { fill: #f7f7f4; }
	.border { stroke: #26251e33; }
	.text-title { fill: #26251e; font-family: system-ui, -apple-system, sans-serif; }
	.text-axis { fill: #26251e99; font-family: system-ui, -apple-system, sans-serif; }
	.text-peak { fill: #26251e; font-family: system-ui, -apple-system, sans-serif; }
	.grid { stroke: #26251e1a; stroke-dasharray: 2,3; }
	.line { stroke: #f54e00; fill: none; stroke-width: 2; }
	.area { fill: url(#areaFill); }
	.peak-dot { fill: #f54e00; }
	.grad-start { stop-color: rgba(245,78,0,0.3); }
	.grad-end { stop-color: rgba(245,78,0,0.02); }
	@media (prefers-color-scheme: dark) {
		.bg { fill: #14120b; }
		.border { stroke: #edecec1a; }
		.text-title { fill: #edecec; }
		.text-axis { fill: #edecec99; }
		.text-peak { fill: #edecec; }
		.grid { stroke: #edecec1a; }
		.line { stroke: #f54e00; }
		.peak-dot { fill: #f54e00; }
		.grad-start { stop-color: rgba(245,78,0,0.3); }
		.grad-end { stop-color: rgba(245,78,0,0.02); }
	}
</style>
<rect class="bg" x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="6"/>
<rect class="border" x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="6" fill="none" stroke-width="1"/>
<text class="text-title" x="${padLeft}" y="20" font-size="12" font-weight="600">Monthly Commits</text>
${yTicks.join("")}
<path class="area" d="${areaPath}"/>
<path class="line" d="${linePath}"/>
<circle class="peak-dot" cx="${peak.x.toFixed(1)}" cy="${peak.y.toFixed(1)}" r="4"/>
<text class="text-peak" x="${peak.x.toFixed(1)}" y="${(peak.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600">${maxCommits.toLocaleString()}</text>
${labels.join("")}
</svg>`;

	return new Response(svg, {
		headers: {
			"Content-Type": "image/svg+xml",
			"Cache-Control": "public, max-age=43200, s-maxage=43200",
		},
	});
}

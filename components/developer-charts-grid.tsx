'use client'

import {
	GitBranch,
	GitCommit,
	GitPullRequest,
	MessageSquare,
	TrendingUp,
	Users,
} from 'lucide-react'
import { parseAsStringLiteral, useQueryState } from 'nuqs'
import { useMemo } from 'react'
import { Area, AreaChart, Bar, BarChart, Cell } from 'recharts'
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart'
import githubData from '@/data/github.json'
import { cn } from '@/lib/utils'
import type { FilteredTotals, TimeRange } from '@/types'

type MonthlyData = (typeof githubData.monthly)[number]

interface ChartSectionProps {
	title: string
	icon: React.ElementType
	value: string | number
	subValue?: string
	insight?: string
	children: React.ReactNode
	className?: string
}

function ChartSection({
	title,
	icon: Icon,
	value,
	subValue,
	insight,
	children,
	className = '',
}: ChartSectionProps) {
	return (
		<div className={`flex flex-col ${className}`}>
			<div className="flex flex-col gap-4 sm:gap-6 px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10">
				<div className="flex items-center gap-3">
					<Icon className="size-5 text-theme-accent shrink-0" strokeWidth={1} />
					<h4 className="text-base sm:text-lg font-medium font-serif">{title}</h4>
				</div>
				<div className="flex items-baseline gap-2">
					<span className="text-2xl sm:text-3xl font-serif tabular-nums">
						{typeof value === 'number' ? value.toLocaleString() : value}
					</span>
					{subValue && <span className="text-base opacity-60">{subValue}</span>}
				</div>
			</div>
			<div className="border-t dark:border-white/10 border-zinc-300 border-dashed px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-8">
				{children}
			</div>
			{insight && (
				<div className="px-5 pb-6 sm:px-8 sm:pb-8 md:px-10 md:pb-8 -mt-2">
					<p className="text-xs sm:text-base opacity-60">{insight}</p>
				</div>
			)}
		</div>
	)
}

function CommitsChart({ data, totals }: { data: MonthlyData[]; totals: FilteredTotals }) {
	const chartData = data.map((item) => ({
		month: item.month.replace(' 2025', '').replace(' 2026', ''),
		commits: item.commits,
	}))

	const chartConfig: ChartConfig = {
		commits: { label: 'Commits', color: 'hsl(var(--theme-accent))' },
	}

	const peak = data.reduce((max, item) => (item.commits > max.commits ? item : max), data[0])

	return (
		<ChartSection
			title="Commits"
			icon={GitCommit}
			value={totals.commits}
			subValue="total"
			insight={`Peak: ${peak.month} (${peak.commits.toLocaleString()})`}
			className="border-r dark:border-white/10 border-zinc-300"
		>
			<ChartContainer config={chartConfig} className="h-24 sm:h-32 w-full">
				<AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<defs>
						<linearGradient id="commitsGrad" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="var(--theme-accent)" stopOpacity={0.3} />
							<stop offset="100%" stopColor="var(--theme-accent)" stopOpacity={0} />
						</linearGradient>
					</defs>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Area
						type="monotone"
						dataKey="commits"
						stroke="var(--theme-accent)"
						strokeWidth={1.5}
						fill="url(#commitsGrad)"
					/>
				</AreaChart>
			</ChartContainer>
		</ChartSection>
	)
}

function PullRequestsChart({ data, totals }: { data: MonthlyData[]; totals: FilteredTotals }) {
	const chartData = data.map((item) => ({
		month: item.month.replace(' 2025', '').replace(' 2026', ''),
		created: item.prsCreated,
		merged: item.prsMerged,
	}))

	const chartConfig: ChartConfig = {
		created: { label: 'Created', color: 'hsl(var(--theme-accent))' },
		merged: { label: 'Merged', color: 'hsl(142 76% 36%)' },
	}

	const mergeRate =
		totals.prsCreated > 0 ? `${((totals.prsMerged / totals.prsCreated) * 100).toFixed(1)}%` : '0%'

	return (
		<ChartSection
			title="Pull Requests"
			icon={GitPullRequest}
			value={totals.prsMerged}
			subValue={`merged of ${totals.prsCreated.toLocaleString()}`}
			insight={`${mergeRate} merge rate`}
			className="border-r dark:border-white/10 border-zinc-300"
		>
			<ChartContainer config={chartConfig} className="h-24 sm:h-32 w-full">
				<BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Bar dataKey="created" fill="var(--theme-accent)" opacity={0.4} radius={[1, 1, 0, 0]} />
					<Bar dataKey="merged" fill="var(--theme-accent)" radius={[1, 1, 0, 0]} />
				</BarChart>
			</ChartContainer>
		</ChartSection>
	)
}

function IssuesChart({ data, totals }: { data: MonthlyData[]; totals: FilteredTotals }) {
	const chartData = data.map((item) => ({
		month: item.month.replace(' 2025', '').replace(' 2026', ''),
		issues: item.issues,
	}))

	const chartConfig: ChartConfig = {
		issues: { label: 'Issues', color: 'hsl(var(--theme-accent))' },
	}

	return (
		<ChartSection title="Issues" icon={MessageSquare} value={totals.issues} subValue="total">
			<ChartContainer config={chartConfig} className="h-24 sm:h-32 w-full">
				<BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Bar dataKey="issues" fill="var(--theme-accent)" opacity={0.7} radius={[1, 1, 0, 0]} />
				</BarChart>
			</ChartContainer>
		</ChartSection>
	)
}

function ReposChart({ data, totals }: { data: MonthlyData[]; totals: FilteredTotals }) {
	const chartData = data.map((item) => ({
		month: item.month.replace(' 2025', '').replace(' 2026', ''),
		repos: item.repos,
	}))

	const chartConfig: ChartConfig = {
		repos: { label: 'New Repos', color: 'hsl(var(--theme-accent))' },
	}

	const daysInPeriod = data.length * 30
	const reposPerDay = Math.round(totals.repos / daysInPeriod)

	return (
		<ChartSection
			title="Repositories"
			icon={GitBranch}
			value={totals.repos}
			subValue="created"
			insight={`~${reposPerDay} repos/day`}
			className="border-r dark:border-white/10 border-zinc-300"
		>
			<ChartContainer config={chartConfig} className="h-24 sm:h-32 w-full">
				<AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<defs>
						<linearGradient id="reposGrad" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="var(--theme-accent)" stopOpacity={0.3} />
							<stop offset="100%" stopColor="var(--theme-accent)" stopOpacity={0} />
						</linearGradient>
					</defs>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Area
						type="monotone"
						dataKey="repos"
						stroke="var(--theme-accent)"
						strokeWidth={1.5}
						fill="url(#reposGrad)"
					/>
				</AreaChart>
			</ChartContainer>
		</ChartSection>
	)
}

function DevelopersChart({ data }: { data: MonthlyData[] }) {
	const chartData = data.map((item) => ({
		month: item.month.replace(' 2025', '').replace(' 2026', ''),
		developers: item.activeDevelopers,
	}))

	const chartConfig: ChartConfig = {
		developers: { label: 'Active Developers', color: 'hsl(var(--theme-accent))' },
	}

	const latestMonth = data[data.length - 1]
	const latestDevs = latestMonth.activeDevelopers

	return (
		<ChartSection
			title="Active Developers"
			icon={Users}
			value={latestDevs}
			subValue={`in ${latestMonth.month.replace(' 2025', '').replace(' 2026', '')}`}
			insight="Growing month-over-month"
			className="border-r dark:border-white/10 border-zinc-300"
		>
			<ChartContainer config={chartConfig} className="h-24 sm:h-32 w-full">
				<AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<defs>
						<linearGradient id="devsGrad" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="var(--theme-accent)" stopOpacity={0.3} />
							<stop offset="100%" stopColor="var(--theme-accent)" stopOpacity={0} />
						</linearGradient>
					</defs>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Area
						type="monotone"
						dataKey="developers"
						stroke="var(--theme-accent)"
						strokeWidth={1.5}
						fill="url(#devsGrad)"
					/>
				</AreaChart>
			</ChartContainer>
		</ChartSection>
	)
}

function GrowthChart({ data }: { data: MonthlyData[] }) {
	const chartData = data
		.filter((item) => item.momGrowth)
		.map((item) => {
			const growth = item.momGrowth!.replace('%', '').replace('+', '')
			return {
				month: item.month.replace(' 2025', '').replace(' 2026', ''),
				growth: parseFloat(growth),
				positive: !item.momGrowth!.startsWith('-'),
			}
		})

	const chartConfig: ChartConfig = {
		growth: { label: 'MoM Growth %', color: 'hsl(var(--theme-accent))' },
	}

	const peakGrowth = chartData.reduce(
		(max, item) => (item.growth > max.growth ? item : max),
		chartData[0] || { month: '', growth: 0 },
	)

	return (
		<ChartSection
			title="Month-over-Month"
			icon={TrendingUp}
			value={peakGrowth.growth > 0 ? `+${peakGrowth.growth}%` : `${peakGrowth.growth}%`}
			subValue="peak growth"
			insight={peakGrowth.month ? `${peakGrowth.month} highest growth` : undefined}
		>
			<ChartContainer config={chartConfig} className="h-24 sm:h-32 w-full">
				<BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Bar dataKey="growth" radius={[1, 1, 0, 0]}>
						{chartData.map((entry, index) => (
							<Cell key={index} fill="var(--theme-accent)" opacity={entry.positive ? 0.8 : 0.4} />
						))}
					</Bar>
				</BarChart>
			</ChartContainer>
		</ChartSection>
	)
}

const timeRanges: { value: TimeRange; label: string }[] = [
	{ value: '3', label: '3 Months' },
	{ value: '6', label: '6 Months' },
	{ value: '12', label: '12 Months' },
]

export function DeveloperChartsGrid({ className }: { className?: string }) {
	const [timeRange, setTimeRange] = useQueryState(
		'range',
		parseAsStringLiteral(['3', '6', '12'] as const).withDefault('12'),
	)

	const filteredData = useMemo(() => {
		const months = parseInt(timeRange, 10)
		return githubData.monthly.slice(-months)
	}, [timeRange])

	const filteredTotals = useMemo<FilteredTotals>(
		() => ({
			commits: filteredData.reduce((sum, m) => sum + m.commits, 0),
			prsCreated: filteredData.reduce((sum, m) => sum + m.prsCreated, 0),
			prsMerged: filteredData.reduce((sum, m) => sum + m.prsMerged, 0),
			issues: filteredData.reduce((sum, m) => sum + m.issues, 0),
			repos: filteredData.reduce((sum, m) => sum + m.repos, 0),
		}),
		[filteredData],
	)

	const periodLabel = useMemo(() => {
		if (timeRange === '3') return 'Last 3 months'
		if (timeRange === '6') return 'Last 6 months'
		return githubData.overview.dataPeriod
	}, [timeRange])

	const mergeRate =
		filteredTotals.prsCreated > 0
			? `${((filteredTotals.prsMerged / filteredTotals.prsCreated) * 100).toFixed(1)}%`
			: '0%'

	return (
		<div
			className={cn(
				'flex flex-col border-b dark:border-white/10 border-zinc-300 w-full max-w-6xl mx-auto',
				className,
			)}
		>
			<div className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
				<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
					<h3 className="text-xl sm:text-2xl font-medium font-serif">Snapshot of Activity</h3>
					<div className="flex w-full sm:w-auto">
						{timeRanges.map((tr, index) => (
							<button
								key={tr.value}
								type="button"
								onClick={() => setTimeRange(tr.value)}
								className={cn(
									'px-3 py-1.5 text-sm sm:px-4 sm:py-2 sm:text-base border dark:border-white/20 border-zinc-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/50 focus-visible:z-10 w-full sm:w-auto',
									index === 0 && 'border-r-0',
									index === timeRanges.length - 1 && 'border-l-0',
									index !== 0 && index !== timeRanges.length - 1 && 'border-x-0',
									timeRange === tr.value
										? 'bg-theme-accent text-theme-fg'
										: 'dark:bg-white/5 bg-zinc-100 hover:dark:bg-white/10 hover:bg-zinc-200',
								)}
							>
								{tr.label}
							</button>
						))}
					</div>
				</div>

				<div className="flex items-start gap-4 p-4 sm:p-6 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1">
					<TrendingUp
						className="size-5 text-theme-accent shrink-0 mt-0.5"
						strokeWidth={1}
						aria-hidden="true"
					/>
					<p className="text-base opacity-80">
						{periodLabel}: {filteredTotals.commits.toLocaleString()} commits across{' '}
						{filteredTotals.repos.toLocaleString()} repositories with {mergeRate} PR merge rate.
					</p>
				</div>
			</div>

			<div className="border-t dark:border-white/10 border-zinc-300 border-dashed">
				<div className="grid grid-cols-1 md:grid-cols-3 border-b dark:border-white/10 border-zinc-300">
					<CommitsChart data={filteredData} totals={filteredTotals} />
					<PullRequestsChart data={filteredData} totals={filteredTotals} />
					<IssuesChart data={filteredData} totals={filteredTotals} />
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3">
					<ReposChart data={filteredData} totals={filteredTotals} />
					<DevelopersChart data={filteredData} />
					<GrowthChart data={filteredData} />
				</div>
			</div>
		</div>
	)
}

'use client'

import { parseAsStringLiteral, useQueryState } from 'nuqs'
import githubData from '@/data/github.json'
import { cn } from '@/lib/utils'

const timeWindows = ['30', '90', '180'] as const

export function DeveloperCombinedChart() {
	const [timeWindow, setTimeWindow] = useQueryState(
		'period',
		parseAsStringLiteral(timeWindows).withDefault('90'),
	)

	const commitsTotal = githubData.commits[timeWindow].count
	const prsTotal = githubData['pull-requests'][timeWindow].count
	const issuesTotal = githubData.issues[timeWindow].count
	const reposTotal = githubData.repos[timeWindow].count

	return (
		<div className="flex flex-col border-b dark:border-white/10 border-zinc-300 w-full max-w-6xl mx-auto border-x">
			<div className="flex items-center justify-between px-20 py-16">
				<h3 className="text-2xl font-medium font-serif">Developer Activity Overview</h3>
				<div className="flex">
					{timeWindows.map((tw, index) => (
						<button
							key={tw}
							type="button"
							onClick={() => setTimeWindow(tw)}
							className={cn(
								'px-4 py-2 text-base border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/50 focus-visible:z-10',
								index === 0 && 'border-r-0 rounded-l',
								index === timeWindows.length - 1 && 'border-l-0 rounded-r',
								index !== 0 && index !== timeWindows.length - 1 && 'border-x-0',
								timeWindow === tw
									? 'bg-theme-accent text-theme-fg'
									: 'bg-white/5 hover:dark:bg-white/10 bg-zinc-300',
							)}
						>
							{tw} Days
						</button>
					))}
				</div>
			</div>

			<div className="border-t dark:border-white/10 border-zinc-300 border-dashed flex flex-col w-full">
				<div className="grid grid-cols-4 border-t dark:border-white/10 border-zinc-300 border-dashed">
					<div className="flex flex-col gap-1 px-20 pb-12 pt-12 border-r dark:border-white/10 border-zinc-300">
						<span className="text-base opacity-60">Commits</span>
						<span className="text-2xl font-medium tabular-nums">
							{commitsTotal.toLocaleString()}
						</span>
					</div>
					<div className="flex flex-col gap-1 px-20 pb-12 pt-12 border-r dark:border-white/10 border-zinc-300">
						<span className="text-base opacity-60">Pull Requests</span>
						<span className="text-2xl font-medium tabular-nums">{prsTotal.toLocaleString()}</span>
					</div>
					<div className="flex flex-col gap-1 px-20 pb-12 pt-12 border-r dark:border-white/10 border-zinc-300">
						<span className="text-base opacity-60">Issues</span>
						<span className="text-2xl font-medium tabular-nums">{issuesTotal.toLocaleString()}</span>
					</div>
					<div className="flex flex-col gap-1 px-20 pb-12 pt-12 border-r dark:border-white/10 border-zinc-300">
						<span className="text-base opacity-60">Repos</span>
						<span className="text-2xl font-medium tabular-nums">{reposTotal.toLocaleString()}</span>
					</div>
				</div>
			</div>
		</div>
	)
}

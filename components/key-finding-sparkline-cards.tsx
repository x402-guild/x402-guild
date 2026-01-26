'use client'

import { GitBranch, GitCommit, GitPullRequest, Users } from 'lucide-react'
import { KeyFindingSparklineCard } from '@/components/key-finding-sparkline-card'
import { Separator } from '@/components/ui/separator'
import githubData from '@/data/github.json'

const monthly = githubData.monthly

const sparklineCards = [
	{
		number: githubData.commits['90'].count.toLocaleString(),
		title: 'Commits in 90 days',
		icon: GitCommit,
		chartData: monthly.map((m) => ({ value: m.commits })),
		chartType: 'area' as const,
	},
	{
		number: githubData['pull-requests']['90'].merged.toLocaleString(),
		title: 'PRs merged in 90 days',
		icon: GitPullRequest,
		chartData: monthly.map((m) => ({ value: m.prsMerged })),
		chartType: 'bar' as const,
	},
	{
		number: githubData.repos['90'].active.toLocaleString(),
		title: 'Active repositories',
		icon: GitBranch,
		chartData: monthly.map((m) => ({ value: m.repos })),
		chartType: 'area' as const,
	},
	{
		number: '~150+',
		title: 'Active developers (90d)',
		icon: Users,
		chartData: monthly.map((m) => ({ value: m.activeDevelopers })),
		chartType: 'area' as const,
	},
]

export function KeyFindingSparklineCards() {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 relative border-t dark:border-white/10 border-zinc-300">
			{sparklineCards.map((card) => (
				<div key={card.title} className="border-b dark:border-white/10 border-zinc-300">
					<KeyFindingSparklineCard
						number={card.number}
						title={card.title}
						icon={card.icon}
						chartData={card.chartData}
						chartType={card.chartType}
					/>
				</div>
			))}
			<Separator
				orientation="vertical"
				className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden sm:block"
			/>
		</div>
	)
}

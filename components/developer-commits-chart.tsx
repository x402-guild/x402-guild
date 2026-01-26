import { TrendingUp } from 'lucide-react'
import githubData from '@/data/github.json'
import { HorizontalBarChart } from './horizontal-bar-chart'

const commitsData = [
	{
		period: '30 days',
		count: githubData.commits['30'].count,
		extra: githubData.commits['30'].percent,
	},
	{
		period: '90 days',
		count: githubData.commits['90'].count,
		extra: githubData.commits['90'].percent,
	},
	{
		period: '180 days',
		count: githubData.commits['180'].count,
		extra: githubData.commits['180'].percent,
	},
]

export function DeveloperCommitsChart() {
	return (
		<HorizontalBarChart
			title="Commit Activity"
			icon={
				<TrendingUp
					className="size-5 text-theme-accent shrink-0 mt-0.5"
					strokeWidth={1}
					aria-hidden="true"
				/>
			}
			insight={
				<>
					Insight: {githubData.commits['90'].percent} of all x402 commits happened in the last 90
					days, with peak activity in {githubData.totals.peakMonth} (
					{githubData.totals.peakCommits.toLocaleString()} commits).
				</>
			}
			items={commitsData}
		/>
	)
}

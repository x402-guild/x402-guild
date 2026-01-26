import { GitPullRequest } from 'lucide-react'
import githubData from '@/data/github.json'
import { HorizontalBarChart } from './horizontal-bar-chart'

const pullRequestsData = [
	{
		period: '30 days',
		count: githubData['pull-requests']['30'].count,
		extra: githubData['pull-requests']['30'].rate,
	},
	{
		period: '90 days',
		count: githubData['pull-requests']['90'].count,
		extra: githubData['pull-requests']['90'].rate,
	},
	{
		period: '180 days',
		count: githubData['pull-requests']['180'].count,
		extra: githubData['pull-requests']['180'].rate,
	},
]

export function DeveloperPullRequestsChart() {
	return (
		<HorizontalBarChart
			title="Pull Request Activity"
			icon={
				<GitPullRequest
					className="size-5 text-theme-accent shrink-0 mt-0.5"
					strokeWidth={1}
					aria-hidden="true"
				/>
			}
			insight={
				<>
					Insight: {githubData.totals.prsMerged.toLocaleString()} PRs merged over 12 months with a{' '}
					{githubData.totals.mergeRate} merge rate. ~
					{Math.round(githubData['pull-requests']['30'].merged / 30)} PRs merged per day in the last
					30 days.
				</>
			}
			items={pullRequestsData}
		/>
	)
}

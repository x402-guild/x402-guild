import { MessageSquare } from 'lucide-react'
import githubData from '@/data/github.json'
import { HorizontalBarChart } from './horizontal-bar-chart'

const issuesData = [
	{
		period: '30 days',
		count: githubData.issues['30'].count,
		extra: githubData.issues['30'].rate || '—',
	},
	{
		period: '90 days',
		count: githubData.issues['90'].count,
		extra: githubData.issues['90'].rate || '—',
	},
	{
		period: '180 days',
		count: githubData.issues['180'].count,
		extra: githubData.issues['180'].rate || '—',
	},
]

export function DeveloperIssuesChart() {
	return (
		<HorizontalBarChart
			title="Issue Activity"
			icon={
				<MessageSquare
					className="size-5 text-theme-accent shrink-0 mt-0.5"
					strokeWidth={1}
					aria-hidden="true"
				/>
			}
			insight={
				<>
					Insight: {githubData.totals.issues.toLocaleString()} total issues created over 12 months.
					{issuesData[1].extra &&
						` ${issuesData[1].extra} of issues were closed in the last 90 days, showing active
						maintenance and community engagement.`}
				</>
			}
			items={issuesData}
		/>
	)
}

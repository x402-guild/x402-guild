import { GitBranch } from 'lucide-react'
import githubData from '@/data/github.json'

const reposData = [
	{
		period: '30 days',
		count: githubData.repos['30'].count,
		active: githubData.repos['30'].active,
	},
	{
		period: '90 days',
		count: githubData.repos['90'].count,
		active: githubData.repos['90'].active,
	},
	{
		period: '180 days',
		count: githubData.repos['180'].count,
		active: githubData.repos['180'].active,
	},
]

const maxCount = Math.max(...reposData.map((d) => d.count))

export function DeveloperReposChart() {
	return (
		<div className="flex flex-col border-b dark:border-white/10 border-zinc-300 w-full max-w-6xl mx-auto">
			<div className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
				<h3 className="text-xl sm:text-2xl font-medium font-serif">Repository Activity</h3>

				<div className="flex items-start gap-4 p-6 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1">
					<GitBranch
						className="size-5 text-theme-accent shrink-0 mt-0.5"
						strokeWidth={1}
						aria-hidden="true"
					/>
					<p className="text-base opacity-80">
						Insight: {githubData.totals.repos.toLocaleString()} total x402 repos created over 12
						months.
						{githubData.repos['30'].count} new repos in the last 30 days (~
						{Math.round(githubData.repos['30'].count / 30)}/day).
						{githubData.repos['30'].active} repos with commits in last 30 days.
					</p>
				</div>
			</div>

			<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed gap-6 sm:gap-8 md:gap-10 flex flex-col w-full">
				<div className="flex flex-col gap-2 sm:gap-3">
					{reposData.map((item) => (
						<div key={item.period} className="flex items-center gap-2 sm:gap-4 group">
							<span className="w-16 sm:w-24 text-sm sm:text-base">{item.period}</span>
							<div className="flex-1 h-8 bg-white/5 relative">
								<div
									className="h-full bg-theme-accent/60 group-hover:bg-theme-accent transition-all"
									style={{
										width: `${(item.count / maxCount) * 100}%`,
									}}
								/>
							</div>
							<span className="w-14 sm:w-20 text-right tabular-nums text-sm sm:text-base">
								{item.count.toLocaleString()}
							</span>
							<span className="w-12 sm:w-16 text-right tabular-nums text-sm sm:text-base opacity-60">
								{item.active.toLocaleString()}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

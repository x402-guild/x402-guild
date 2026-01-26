import { KeyFindingCard } from '@/components/key-finding-card'
import { Separator } from '@/components/ui/separator'
import githubData from '@/data/github.json'
import { getProjects } from '@/lib/data'
import { getProjectStats } from '@/lib/projects'

export const SectionKeyFindings = () => {
	const projects = getProjects()
	const stats = getProjectStats(projects)

	const serviceEndpoints = projects.filter((p) => p.primaryCategory === 'service-endpoint').length
	const facilitators = projects.filter((p) => p.primaryCategory === 'facilitator').length
	const activeRepos90d = githubData.repos['90'].active
	const productionPercent = Math.round((stats.withProduction / stats.total) * 100)

	const cards = [
		{
			number: stats.total.toLocaleString(),
			title: 'Ecosystem breadth is real',
			description:
				'Distinct projects tracked across client integrations, service endpoints, facilitators, infrastructure, and tooling.',
			icon: 'Layers' as const,
		},
		{
			number: `${productionPercent}%`,
			title: 'Production is not hypothetical',
			description:
				'Of cataloged projects report production users or live deployments, not just prototypes or demos.',
			icon: 'Rocket' as const,
		},
		{
			number: serviceEndpoints.toLocaleString(),
			title: 'Paid endpoints are growing',
			description:
				'Service endpoints accept x402 payments today, spanning AI inference, data APIs, and compute.',
			icon: 'Zap' as const,
		},
		{
			number: activeRepos90d.toLocaleString(),
			title: 'Developer momentum is measurable',
			description:
				'Active repositories in the past 90 days, based on public GitHub signals across the ecosystem.',
			icon: 'GitBranch' as const,
		},
		{
			number: facilitators.toLocaleString(),
			title: 'Facilitator surface area is expanding',
			description:
				'Facilitator services simplify verification and settlement, forming a critical middleware layer for the protocol.',
			icon: 'Network' as const,
		},
	]

	return (
		<div className="flex flex-col w-full relative bg-theme-fg border-b dark:border-white/10 border-zinc-300 text-theme-bg">
			<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300 flex flex-col">
				<div className="px-5 sm:px-8 md:px-20 py-10 sm:py-16 md:py-20 flex flex-col gap-3">
					<span className="text-lg text-theme-accent">Data-backed</span>
					<h2 className="text-3xl sm:text-4xl font-serif dark:text-white text-black tracking-lg text-pretty">
						Key findings (this edition)
					</h2>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 relative border-t dark:border-white/10 border-zinc-300">
					{cards.map((card) => (
						<div key={card.title} className="border-b dark:border-white/10 border-zinc-300">
							<KeyFindingCard
								number={card.number}
								title={card.title}
								description={card.description}
								icon={card.icon}
							/>
						</div>
					))}
					{cards.length % 2 !== 0 && (
						<div className="border-b dark:border-white/10 border-zinc-300 hidden sm:block" />
					)}
					<Separator
						orientation="vertical"
						className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden sm:block"
					/>
				</div>
			</div>
		</div>
	)
}

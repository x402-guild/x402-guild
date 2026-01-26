import { AlertTriangle, Bot, Code, GitBranch } from 'lucide-react'
import { ListItem } from './list-item'

interface DefinitionCardProps {
	icon: React.ElementType
	title: string
	description: string
}

function DefinitionCard({ icon: Icon, title, description }: DefinitionCardProps) {
	return (
		<div className="flex flex-col gap-5">
			<Icon className="size-8 text-theme-accent shrink-0" strokeWidth={1} aria-hidden="true" />
			<div className="flex flex-col gap-3">
				<h4 className="text-lg dark:text-white text-black font-serif">{title}</h4>
				<p className="text-lg opacity-80 leading-relaxed">{description}</p>
			</div>
		</div>
	)
}

export function DeveloperMethodology() {
	return (
		<div className="flex flex-col w-full text-theme-bg">
			<div className="flex flex-col">
				<div className="flex flex-col gap-4 sm:gap-6 px-5 py-10 sm:px-8 sm:py-16 md:px-20 md:py-20 border-b dark:border-white/10 border-zinc-300">
					<h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-serif tracking-lg">Methodology</h2>
					<p className="text-lg opacity-80 max-w-3xl">
						Understanding how we collect, filter, and present developer activity data for the x402
						ecosystem.
					</p>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Definitions
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 md:gap-20 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						<DefinitionCard
							icon={Code}
							title="Active Developer (90d)"
							description="A unique non-bot contributor with at least one commit during the last 90 days across included repositories."
						/>
						<DefinitionCard
							icon={GitBranch}
							title="Included Repositories"
							description="Discovered via keyword search and curated tagging; duplicates and mirrors are removed where possible."
						/>
						<DefinitionCard
							icon={Bot}
							title="Bot Filtering"
							description="Known automation accounts (dependabot, renovate, github-actions, etc.) are excluded from contributor counts."
						/>
					</div>
				</div>

				<div className="flex flex-col">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Limitations
					</h3>
					<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						<div className="grid gap-3">
							<LimitationItem>
								Stars and commits can be gamed or noisy; use multiple metrics when evaluating
								projects.
							</LimitationItem>
							<LimitationItem>
								Mono-repos may inflate activity relative to multi-repo projects.
							</LimitationItem>
							<LimitationItem>
								Private repos and closed-source products may appear as &quot;N/A&quot; or be absent
								entirely.
							</LimitationItem>
							<LimitationItem>
								GitHub API rate limits may cause temporary gaps in historical data collection.
							</LimitationItem>
							<LimitationItem>
								Fork activity is included but may represent duplicated rather than original work.
							</LimitationItem>
						</div>
					</div>
				</div>

				<div className="flex flex-col border-t dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Data Sources
					</h3>
					<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						<div className="grid gap-10">
							<ListItem
								title="Primary sources"
								items={[
									'GitHub REST and GraphQL APIs for repository and contributor data',
									'GitHub Archive for historical event analysis',
									'Manual curation for x402-specific repository tagging',
								]}
							/>
							<ListItem
								title="Update frequency"
								items={[
									'Real-time: Repository metadata and recent commits',
									'Daily: Contributor aggregations and trend calculations',
									'Weekly: Full historical reconciliation',
								]}
							/>
							<ListItem
								title="Coverage notes"
								items={[
									'Data collection began December 2024',
									'Historical data prior to collection start may be incomplete',
									'Self-hosted GitLab/Gitea instances are not included',
								]}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

function LimitationItem({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex items-start gap-4">
			<AlertTriangle
				className="size-5 text-yellow-500/80 shrink-0 mt-2"
				strokeWidth={1}
				aria-hidden="true"
			/>
			<span className="text-lg">{children}</span>
		</div>
	)
}

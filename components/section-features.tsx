import { FeatureItem } from '@/components/feature-item'
import { Separator } from '@/components/ui/separator'

export const SectionFeatures = () => {
	return (
		<div className="flex flex-col w-full relative bg-theme-fg border-b dark:border-white/10 border-zinc-300 text-theme-bg">
			<div className="max-w-6xl mx-auto flex flex-col gap-14 border-x dark:border-white/10 border-zinc-300">
				<div className="grid grid-cols-1 sm:grid-cols-2">
					<FeatureItem
						icon="Layers"
						title="Stack"
						description="Protocol roles and integration patterns: client, service, facilitator, plus identity and security considerations."
					/>
					<FeatureItem
						icon="Disc2"
						title="Ecosystem"
						description="A structured directory of projects and products across categories (client integrations, endpoints, facilitators, infrastructure, and more)."
					/>
					<div className="col-span-full relative flex items-center justify-center h-px">
						<Separator className="w-full dark:bg-white/10 bg-zinc-300" />
					</div>
					<Separator
						orientation="vertical"
						className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 dark:bg-white/10 bg-zinc-300"
					/>
					<FeatureItem
						icon="GitGraph"
						title="Developer Activity"
						description="GitHub-based signals: active developers, commits, PRs/issues, time-series trends, and an “agent developer slice.”"
					/>
					<FeatureItem
						icon="Activity"
						title="Adoption"
						description="Adoption
Client-facing applications where x402 is visible in product UX (pay-per-action, paywall, or usage-based billing)."
					/>
				</div>
			</div>
		</div>
	)
}

import { ListItem } from './list-item'

export const SectionMethodology = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg">
			<div className="max-w-6xl border-x pt-16 pb-20 px-5 sm:pt-24 sm:pb-28 sm:px-8 md:pt-36 md:pb-40 md:px-20 dark:border-white/10 border-zinc-300 mx-auto flex flex-col gap-8 sm:gap-10 md:gap-14">
				<div className="flex flex-col gap-12">
					<div className="flex flex-col gap-8">
						<span className="text-lg text-theme-accent">Methodology</span>
						<h2 className="text-2xl sm:text-3xl md:text-4xl leading-relaxed font-medium font-serif tracking-lg">
							This report combines ecosystem discovery, public source verification, and GitHub-based
							developer activity signals.
						</h2>
					</div>
				</div>
				<div className="grid gap-10">
					<ListItem
						title="What we verify"
						items={[
							'Public docs and integration claims (where available)',
							'Public repos and example code (where available)',
							'Demos or live endpoints (where available, e.g. GitHub Actions)',
						]}
					/>
					<ListItem
						title="Data freshness"
						items={['Each listing includes a last verified timestamp and source links.']}
					/>
					<ListItem
						title="How to submit updates"
						items={[
							'If you maintain a listed project, submit corrections or missing links. We verify updates before publishing.',
						]}
					/>
				</div>
			</div>
		</div>
	)
}

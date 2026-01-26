import { ListItem } from './list-item'

export const MethodologyContent = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg border-b dark:border-white/10 border-zinc-300">
			<div className="max-w-6xl w-full border-x pt-12 pb-16 px-5 sm:pt-16 sm:pb-20 sm:px-8 md:pt-20 md:pb-28 md:px-20 dark:border-white/10 border-zinc-300 mx-auto flex flex-col gap-12 sm:gap-14 md:gap-16">
				<ListItem
					title="What we verify"
					items={[
						'Public docs and integration claims (where available)',
						'Public repos and example code (where available)',
						'Demos or live endpoints (where available)',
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
	)
}

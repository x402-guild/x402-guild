export const SectionExecutiveSummary = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg border-b dark:border-white/10 border-zinc-300 text-theme-bg">
			<div className="max-w-6xl w-full mx-auto border-x py-10 sm:py-16 md:py-20 dark:border-white/10 border-zinc-300 px-5 sm:px-8 md:px-20 flex flex-col gap-8 md:gap-12">
				<p className="text-lg">
					The x402 ecosystem is evolving from early protocol implementations into a broader stack:
					services that monetize via per-request payments, client libraries that automate payment
					flows, facilitator services that simplify verification and settlement, and supporting
					layers for identity, permissions, and security. This release summarizes the current
					landscape, highlights developer momentum using public GitHub signals, and documents early
					real-world adoption patterns.
				</p>
			</div>
		</div>
	)
}

export const MethodologyHero = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg border-b dark:border-white/10 border-zinc-300">
			<div className="max-w-6xl w-full border-x py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 dark:border-white/10 border-zinc-300 mx-auto flex flex-col gap-8 sm:gap-10 md:gap-14 relative">
				<div className="flex flex-col gap-12 z-10">
					<div className="flex flex-col gap-8">
						<span className="text-lg text-theme-accent">Methodology</span>
						<h1 className="text-3xl sm:text-4xl md:text-6xl leading-tight font-medium font-serif max-w-2xl tracking-xl">
							How we build this directory
						</h1>
					</div>
					<p className="text-lg opacity-80 max-w-3xl">
						This report combines ecosystem discovery, public source verification, and GitHub-based
						developer activity signals.
					</p>
				</div>
			</div>
		</div>
	)
}

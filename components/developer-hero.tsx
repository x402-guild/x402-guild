import { AlertTriangle } from 'lucide-react'

export const DeveloperHero = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg border-b dark:border-white/10 border-zinc-300">
			<div className="max-w-6xl w-full border-x py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 dark:border-white/10 border-zinc-300 mx-auto flex flex-col gap-8 sm:gap-10 md:gap-14 relative">
				<div className="flex flex-col gap-12 z-10">
					<div className="flex flex-col gap-8">
						<span className="text-lg text-theme-accent">Developers</span>
						<h1 className="text-3xl sm:text-4xl md:text-6xl leading-tight font-medium font-serif max-w-2xl tracking-xl">
							Developer Report
						</h1>
					</div>
					<p className="text-lg opacity-80 max-w-3xl">
						This dashboard summarizes public GitHub signals for x402-related repositories. It is
						designed to help technical teams and investors understand ecosystem momentum.
					</p>
					<div className="flex items-start gap-4 p-6 border dark:border-white/10 border-zinc-300 bg-theme-bg/1 dark:bg-white/5 max-w-3xl">
						<AlertTriangle
							className="size-5 text-theme-accent shrink-0 mt-0.5"
							strokeWidth={1}
							aria-hidden="true"
						/>
						<p className="text-base opacity-80">
							These are <strong className="dark:text-white text-black">signals</strong>, not
							rankings. Stars and commits can be noisy, and closed-source work will not appear.
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

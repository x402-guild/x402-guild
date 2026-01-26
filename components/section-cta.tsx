import { Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from './ui/button'

export const SectionCTA = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg">
			<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300 pt-12 pb-14 px-5 sm:pt-16 sm:pb-20 sm:px-8 md:pt-24 md:pb-28 md:px-20 flex flex-col gap-6 sm:gap-8 md:gap-10">
				<div className="flex flex-col gap-6">
					<span className="text-base text-theme-accent">Contribute</span>
					<h2 className="text-2xl sm:text-3xl md:text-4xl leading-relaxed font-medium font-serif text-pretty tracking-lg">
						About x402 Guild
					</h2>
					<p className="text-base opacity-80">
						x402 Guild is a community-driven effort to maintain an open x402 dataset and a periodic
						“State of x402” report.
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
					<Button variant="secondary" size="xl" className="w-full sm:w-auto" asChild>
						<Link href="https://forms.gle/NdFhfYfbXjqXJmV1A" target="_blank">
							<Plus className="h-4 w-4" strokeWidth={1} />
							Submit a Project
						</Link>
					</Button>
					<Button variant="outline" size="xl" className="w-full sm:w-auto" asChild>
						<Link href="https://github.com/x402-guild/x402-guild" target="_blank">
							<Plus className="h-4 w-4" strokeWidth={1} />
							Contribute Data/Metrics
						</Link>
					</Button>
				</div>
			</div>
		</div>
	)
}

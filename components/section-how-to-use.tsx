import { Check } from 'lucide-react'
import Link from 'next/link'
import { Separator } from '@/components/ui/separator'
import { Button } from './ui/button'

export const SectionHowToUse = () => {
	return (
		<div className="flex flex-col w-full bg-theme-fg border-b dark:border-white/10 border-zinc-300 text-theme-bg">
			<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300 flex flex-col">
				<div className="grid grid-cols-1 sm:grid-cols-2 relative">
					{/* Card 1: Ecosystem */}
					<div className="flex flex-col gap-8 p-5 sm:p-8 md:p-20 border-b sm:border-b-0 dark:border-white/10 border-zinc-300">
						<div className="flex flex-col gap-5">
							<h3 className="text-2xl dark:text-white text-black font-serif">Ecosystem</h3>
							<p className="text-base opacity-80 leading-relaxed">
								A tagged directory of x402 projects across endpoints, facilitators, tooling,
								integrations, and agent stacks.
							</p>
						</div>
						<ul className="flex flex-col text-base opacity-60">
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Category + role-in-flow tags
								</span>
							</li>
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Production vs experimental signal
								</span>
							</li>
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Links + short summaries
								</span>
							</li>
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Quick scan to find similar projects
								</span>
							</li>
						</ul>
						<div className="mt-auto pt-2 w-full sm:w-auto">
							<Button variant="outline" size="xl" className="w-full sm:w-auto" asChild>
								<Link href="/ecosystem">Explore Ecosystem &rarr;</Link>
							</Button>
						</div>
					</div>

					{/* Card 2: Developer Report */}
					<div className="flex flex-col gap-10 p-5 sm:p-8 md:p-20 border-b sm:border-b-0 dark:border-white/10 border-zinc-300">
						<div className="flex flex-col gap-5">
							<h3 className="text-2xl dark:text-white text-black font-serif">Developer Report</h3>
							<p className="text-base opacity-80 leading-relaxed">
								A metrics-first view of x402 development using public GitHub signals across repos
								and integrations.
							</p>
						</div>
						<ul className="flex flex-col text-base opacity-60">
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Active contributors + Active repos
								</span>
							</li>
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Commit / PR / issue velocity
								</span>
							</li>
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">Top repos by momentum</span>
							</li>
							<li className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-base dark:text-white text-black">
									Optional agent/MCP-slice trend
								</span>
							</li>
						</ul>
						<div className="mt-auto pt-2 w-full sm:w-auto">
							<Button variant="outline" size="xl" className="w-full sm:w-auto" asChild>
								<Link href="/developer-report">View Developer Report &rarr;</Link>
							</Button>
						</div>
					</div>

					<Separator
						orientation="vertical"
						className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden sm:block"
					/>
				</div>
			</div>
		</div>
	)
}

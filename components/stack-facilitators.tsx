import { ArrowRight, Check, CircleAlert } from 'lucide-react'
import Link from 'next/link'
import stackFacilitatorsJson from '@/data/content/stack-facilitators.json'
import type { StackFacilitatorsData } from '@/types'
import { Button } from './ui/button'

const stackFacilitatorsData = stackFacilitatorsJson as StackFacilitatorsData

const benefits = stackFacilitatorsData.benefits
const tradeoffs = stackFacilitatorsData.tradeoffs

export const StackFacilitators = () => {
	return (
		<div className="flex flex-col w-full text-theme-bg">
			<div className="flex flex-col">
				<div className="flex flex-col gap-4 sm:gap-6 px-5 py-10 sm:px-8 sm:py-16 md:px-20 md:py-20 border-b dark:border-white/10 border-zinc-300">
					<h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-serif tracking-lg">Facilitators</h2>
					<p className="text-lg opacity-80 max-w-3xl">
						Facilitators simplify x402 deployments by verifying payments and handling settlement so
						services can focus on business logic instead of blockchain plumbing.
					</p>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						When to use a facilitator
					</h3>
					<div className="flex flex-col gap-4 sm:gap-6 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{benefits.map((benefit) => (
							<div key={benefit.title} className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<div className="flex flex-col">
									<span className="text-lg dark:text-white text-black">{benefit.title}</span>
									<span className="text-base opacity-60">{benefit.description}</span>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Trade-offs to understand
					</h3>
					<div className="flex flex-col gap-4 sm:gap-6 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{tradeoffs.map((tradeoff) => (
							<div key={tradeoff.title} className="flex items-start gap-4">
								<CircleAlert className="size-5 text-amber-400 shrink-0 mt-2" strokeWidth={1} />
								<div className="flex flex-col">
									<span className="text-lg dark:text-white text-black">{tradeoff.title}</span>
									<span className="text-base opacity-60">{tradeoff.description}</span>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300 pt-12 pb-14 px-5 sm:pt-16 sm:pb-20 sm:px-8 md:pt-24 md:pb-28 md:px-20 flex flex-col gap-6 sm:gap-8 md:gap-10">
					<div className="flex flex-col gap-4 sm:gap-6">
						<span className="text-base text-theme-accent">Contribute</span>
						<h2 className="text-2xl sm:text-3xl md:text-4xl leading-relaxed font-medium font-serif text-pretty tracking-lg">
							Facilitator providers
						</h2>
						<p className="text-base opacity-80">
							The Ecosystem section maintains a capability matrix of facilitator providers
							(networks, assets, hosting model, schemes, pricing if public). Always treat this as a
							current snapshot with last-verified timestamps.
						</p>
					</div>
					<div className="flex gap-3">
						<Button variant="outline" size="xl" asChild>
							<Link href="/ecosystem?category=facilitator">
								View Facilitators
								<ArrowRight className="size-4" strokeWidth={1} />
							</Link>
						</Button>
					</div>
				</div>
			</div>
		</div>
	)
}

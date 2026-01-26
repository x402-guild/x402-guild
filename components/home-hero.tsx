import Link from 'next/link'
import { getCatalogMeta } from '@/lib/data'
import { Button } from './ui/button'

export const HomeHero = () => {
	const { lastUpdated } = getCatalogMeta()
	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg border-b dark:border-white/10 border-zinc-300">
			<div className="max-w-6xl border-x pt-16 pb-20 px-5 sm:pt-24 sm:pb-28 sm:px-8 md:pt-36 md:pb-40 md:px-20 dark:border-white/10 border-zinc-300 mx-auto flex flex-col gap-8 sm:gap-10 md:gap-14 relative">
				<div className="flex flex-col gap-12 z-10">
					<div className="flex flex-col gap-8">
						<div className="flex sm:items-center sm:gap-3 flex-col sm:flex-row">
							<span className="sm:text-lg text-theme-accent">State of x402 - by x402 Guild</span>
							<span className="text-zinc-300 dark:text-white/10 hidden sm:inline">/</span>
							<span className="sm:text-lg">Edition: Q1 2026</span>
						</div>
						<h1 className="text-3xl md:text-5xl lg:text-7xl leading-tight font-medium font-serif tracking-2xl text-pretty">
							Programmable payments for APIs and agents
						</h1>
					</div>
					<p className="text-lg opacity-80 max-w-3xl">
						A community-run view of the x402 ecosystem: what’s shipping and who’s building, and
						who’s using them. Organized, tagged, and backed by public signals.
					</p>

					<div className="flex">Last updated: {lastUpdated}</div>
				</div>
				<div className="flex flex-wrap items-center gap-3 z-10">
					<Button variant="accent" size="xl" className="w-full sm:w-auto" asChild>
						<Link href="/ecosystem">Explore Ecosystem</Link>
					</Button>
					<Button variant="secondary" size="xl" className="w-full sm:w-auto" asChild>
						<Link href="/developer-report">Developer Report</Link>
					</Button>
				</div>
			</div>
		</div>
	)
}

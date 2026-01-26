'use client'

import { MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'

const agentMetrics = [
	{ term: 'agent x402 repos', count: 370 },
	{ term: 'mcp x402 repos', count: 97 },
	{ term: 'a2a x402 repos', count: 44 },
	{ term: 'autonomous payment repos', count: 193 },
]

const _agentRepos = [
	{
		name: 'daydreamsai/lucid-agents',
		stars: 147,
		lang: 'TypeScript',
		commits30d: 13,
		commits90d: '100+',
		contributors: 2,
		focus: 'Commerce SDK',
	},
	{
		name: 'google-agentic-commerce/a2a-x402',
		stars: 425,
		lang: 'Python',
		commits30d: 0,
		commits90d: 9,
		contributors: 3,
		focus: 'A2A Protocol',
	},
	{
		name: 'microchipgnu/MCPay',
		stars: 80,
		lang: 'TypeScript',
		commits30d: 1,
		commits90d: 67,
		contributors: 2,
		focus: 'MCP + x402',
	},
	{
		name: 'AnkanMisra/MicroAI-Paygate',
		stars: 21,
		lang: 'Go',
		commits30d: 86,
		commits90d: '100+',
		contributors: 9,
		focus: 'AI Microservices',
	},
	{
		name: 'nuwa-protocol/x402-exec',
		stars: 13,
		lang: 'TypeScript',
		commits30d: 41,
		commits90d: '100+',
		contributors: 6,
		focus: 'Settlement',
	},
	{
		name: 'daydreamsai/facilitator',
		stars: 14,
		lang: 'TypeScript',
		commits30d: 32,
		commits90d: 84,
		contributors: 3,
		focus: 'Payment Settlement',
	},
]

export function DeveloperAgentSlice() {
	return (
		<div className="flex flex-col">
			<div className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
				<h3 className="text-xl sm:text-2xl font-medium font-serif">AI Agents</h3>
				<div className="flex items-start gap-4 p-4 sm:p-6 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1">
					<MessageSquare
						className="size-5 text-theme-accent shrink-0 mt-0.5"
						strokeWidth={1}
						aria-hidden="true"
					/>
					<p className="text-base opacity-80">
						Insight: ~16% of all x402 commits (90d) are specifically agent-related. Combined
						estimated unique agent repos: ~450-500.
					</p>
				</div>
			</div>

			<div className="border-t dark:border-white/10 border-zinc-300 flex flex-col border-dashed">
				<div className="grid grid-cols-2 md:grid-cols-2">
					{agentMetrics.map((metric, index) => (
						<div
							key={metric.term}
							className={cn('flex flex-col gap-1 px-5 py-6 sm:px-8 sm:py-8 md:px-20 md:py-10', {
								'border-r dark:border-white/10 border-zinc-300': index % 2 === 0,
								// every 2nd item (i.e. odd indexes: 1, 3, ...) do not have border-r
								'border-b dark:border-white/10 border-zinc-300': index < agentMetrics.length - 2,
								// last two items do not have border-b
							})}
						>
							<span className="text-2xl font-serif tabular-nums">{metric.count}</span>
							<span className="text-base opacity-80">{metric.term}</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

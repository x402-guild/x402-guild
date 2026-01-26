'use client'

import { Info } from 'lucide-react'
import { agentRepos } from '@/lib/agent-repos'
import { RepoTable, starsColumn } from './repo-table'

const coreRepos = [
	{
		name: 'coinbase/x402',
		stars: 5317,
		lang: 'TypeScript',
		commits30d: 78,
		commits90d: '100+',
		commits180d: '100+',
		contributors: 61,
	},
	{
		name: 'x402-rs/x402-rs',
		stars: 215,
		lang: 'Rust',
		commits30d: '100+',
		commits90d: '100+',
		commits180d: '100+',
		contributors: 4,
	},
	{
		name: 'mark3labs/x402-go',
		stars: 24,
		lang: 'Go',
		commits30d: 5,
		commits90d: '100+',
		commits180d: '100+',
		contributors: 4,
	},
	{
		name: 'bit-gpt/h402',
		stars: 32,
		lang: 'TypeScript',
		commits30d: 0,
		commits90d: 7,
		commits180d: 35,
		contributors: 2,
	},
]

const toolingRepos = [
	{
		name: 'Merit-Systems/x402scan',
		stars: 266,
		lang: 'TypeScript',
		commits30d: '100+',
		commits90d: '100+',
		focus: 'Explorer',
	},
	{
		name: 'settleonbase/x402sdk',
		stars: 58,
		lang: 'TypeScript',
		commits30d: 30,
		commits90d: '100+',
		focus: 'SDK',
	},
	{
		name: 'faremeter/faremeter',
		stars: 58,
		lang: 'TypeScript',
		commits30d: 15,
		commits90d: 98,
		focus: 'Payments',
	},
	{
		name: 'PayAINetwork/x402-solana',
		stars: 28,
		lang: 'TypeScript',
		commits30d: 5,
		commits90d: 41,
		focus: 'Solana',
	},
]

const releaseData = [
	{ name: 'daydreamsai/lucid-agents', total: 50, recent: 50 },
	{ name: 'daydreamsai/daydreams', total: 50, recent: 17 },
	{ name: 'x402-rs/x402-rs', total: 21, recent: 12 },
	{ name: 'mark3labs/x402-go', total: 15, recent: 15 },
	{ name: 'Merit-Systems/x402scan', total: 7, recent: 7 },
]

export function DeveloperTopRepos() {
	return (
		<div className="flex flex-col">
			<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
				<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
					Top Agent Repositories
				</h3>
				<div className="border-t dark:border-white/10 border-zinc-300 py-8 px-5 sm:py-12 sm:px-8 md:py-16 md:px-20 border-dashed overflow-x-auto">
					<RepoTable
						data={agentRepos}
						minWidth="500px"
						columns={[
							starsColumn(),
							{
								header: '90d Commits',
								align: 'right',
								tabularNums: true,
								render: (r) => r.commits90d,
							},
							{
								header: 'Contributors',
								align: 'right',
								tabularNums: true,
								render: (r) => r.contributors,
							},
							{ header: 'Focus', align: 'right', dimmed: true, render: (r) => r.focus },
						]}
					/>
				</div>
			</div>

			<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
				<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
					Core Protocol Implementations
				</h3>
				<div className="border-t dark:border-white/10 border-zinc-300 py-8 px-5 sm:py-12 sm:px-8 md:py-16 md:px-20 border-dashed overflow-x-auto">
					<RepoTable
						data={coreRepos}
						columns={[
							starsColumn(),
							{
								header: 'Commits (90d)',
								align: 'right',
								tabularNums: true,
								render: (r) => r.commits90d,
							},
							{
								header: 'Contributors (90d)',
								align: 'right',
								tabularNums: true,
								render: (r) => r.contributors,
							},
						]}
					/>
				</div>
			</div>

			<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
				<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
					Tooling & SDKs
				</h3>
				<div className="border-t dark:border-white/10 border-zinc-300 py-8 px-5 sm:py-12 sm:px-8 md:py-16 md:px-20 border-dashed overflow-x-auto">
					<RepoTable
						data={toolingRepos}
						columns={[
							starsColumn(),
							{
								header: 'Commits (90d)',
								align: 'right',
								tabularNums: true,
								render: (r) => r.commits90d,
							},
							{ header: 'Focus', align: 'right', dimmed: true, render: (r) => r.focus },
						]}
					/>
				</div>
			</div>

			<div className="flex flex-col">
				<div className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
					<h3 className="text-xl sm:text-2xl font-medium font-serif">Release Cadence</h3>

					<div className="flex items-start gap-4 p-4 sm:p-6 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1">
						<Info
							className="size-5 text-theme-accent shrink-0 mt-0.5"
							strokeWidth={1}
							aria-hidden="true"
						/>
						<p className="text-base opacity-80">
							Note: coinbase/x402 uses npm package releases rather than GitHub releases.
						</p>
					</div>
				</div>

				<div className="border-t dark:border-white/10 border-zinc-300 py-8 px-5 sm:py-12 sm:px-8 md:py-16 md:px-20 border-dashed overflow-x-auto">
					<RepoTable
						data={releaseData}
						minWidth="400px"
						buildRowHref={(r) => `https://github.com/${r.name}/releases`}
						columns={[
							{
								header: 'Total Releases',
								align: 'right',
								tabularNums: true,
								render: (r) => r.total,
							},
							{
								header: '180d Releases',
								align: 'right',
								tabularNums: true,
								render: (r) => r.recent,
							},
						]}
					/>
				</div>
			</div>
		</div>
	)
}

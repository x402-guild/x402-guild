'use client'

import { Info } from 'lucide-react'

const languages = [
	{ name: 'TypeScript', repos: 1226, percent: 56.3, color: '#3178c6' },
	{ name: 'JavaScript', repos: 255, percent: 11.7, color: '#f7df1e' },
	{ name: 'Python', repos: 139, percent: 6.4, color: '#3572A5' },
	{ name: 'Rust', repos: 55, percent: 2.5, color: '#dea584' },
	{ name: 'Solidity', repos: 48, percent: 2.2, color: '#AA6746' },
	{ name: 'Go', repos: 40, percent: 1.8, color: '#00ADD8' },
	{ name: 'Other/None', repos: 415, percent: 19.1, color: '#6b7280' },
]

const maxRepos = Math.max(...languages.map((l) => l.repos))

export function DeveloperLanguageDistribution() {
	return (
		<div className="flex flex-col border-b dark:border-white/10 border-zinc-300 w-full max-w-6xl mx-auto">
			<div className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
				<h3 className="text-xl sm:text-2xl font-medium font-serif">Language Distribution</h3>

				<div className="flex items-start gap-4 p-4 sm:p-6 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1">
					<Info
						className="size-5 text-theme-accent shrink-0 mt-0.5"
						strokeWidth={1}
						aria-hidden="true"
					/>
					<p className="text-base opacity-80">
						TypeScript dominates the app layer (56%), while Rust (55 repos) and Go (40 repos) serve
						infrastructure needs.
					</p>
				</div>
			</div>

			<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
				<div className="flex flex-col gap-2 sm:gap-3">
					{languages.map((lang) => (
						<div key={lang.name} className="flex items-center gap-2 sm:gap-4">
							<span className="w-16 sm:w-32 text-sm sm:text-base truncate">{lang.name}</span>
							<div className="flex-1 h-6 bg-white/5 relative">
								<div
									className="h-full transition-all"
									style={{
										width: `${(lang.repos / maxRepos) * 100}%`,
										backgroundColor: lang.color,
										opacity: 0.8,
									}}
								/>
							</div>
							<span className="w-12 sm:w-20 text-right tabular-nums text-sm sm:text-base">
								{lang.repos.toLocaleString()}
							</span>
							<span className="w-10 sm:w-16 text-right tabular-nums text-sm sm:text-base opacity-60">
								{lang.percent}%
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

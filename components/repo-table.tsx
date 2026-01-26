import { ExternalLink, Star } from 'lucide-react'
import type { RepoTableColumn } from '@/types'

interface RepoTableProps<T extends { name: string }> {
	data: T[]
	columns: RepoTableColumn<T>[]
	buildRowHref?: (row: T) => string
	minWidth?: string
}

function defaultBuildRowHref<T extends { name: string }>(row: T) {
	return `https://github.com/${row.name}`
}

export function starsColumn<T extends { stars: number }>(): RepoTableColumn<T> {
	return {
		header: 'Stars',
		align: 'right',
		tabularNums: true,
		render: (row) => (
			<span className="flex items-center justify-end gap-1">
				<Star className="size-3 opacity-40" strokeWidth={1} aria-hidden="true" />
				{row.stars.toLocaleString()}
			</span>
		),
	}
}

export function RepoTable<T extends { name: string }>({
	data,
	columns,
	buildRowHref,
	minWidth = '400px',
}: RepoTableProps<T>) {
	const getHref = buildRowHref ?? defaultBuildRowHref

	return (
		<table
			className="w-full border dark:border-white/10 border-zinc-300 border-collapse"
			style={{ minWidth }}
		>
			<thead>
				<tr className="border-b dark:border-white/10 border-zinc-300 text-sm sm:text-base opacity-60">
					<th className="text-left px-3 py-2 sm:px-4 sm:py-3 font-normal" colSpan={2}>
						Repository
					</th>
					{columns.map((col) => (
						<th
							key={col.header}
							className={`px-3 py-2 sm:px-4 sm:py-3 font-normal ${col.align === 'left' ? 'text-left' : 'text-right'} ${col.tabularNums ? 'tabular-nums' : ''}`}
						>
							{col.header}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{data.map((row, index) => (
					<tr
						key={row.name}
						className={`hover:bg-white/5 transition-colors group ${index < data.length - 1 ? 'border-b dark:border-white/10 border-zinc-300' : ''}`}
					>
						<td colSpan={2} className="px-3 py-2 sm:px-4 sm:py-3">
							<a
								href={getHref(row)}
								target="_blank"
								rel="noopener noreferrer"
								className="font-mono text-base text-theme-accent flex items-center gap-2"
							>
								{row.name}
								<ExternalLink
									className="size-3 opacity-0 group-hover:opacity-60"
									strokeWidth={1}
									aria-hidden="true"
								/>
							</a>
						</td>
						{columns.map((col) => (
							<td
								key={col.header}
								className={`px-3 py-2 sm:px-4 sm:py-3 ${col.align === 'left' ? 'text-left' : 'text-right'} ${col.tabularNums ? 'tabular-nums' : ''} ${col.dimmed ? 'text-sm sm:text-base opacity-60' : ''}`}
							>
								{col.render(row)}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	)
}

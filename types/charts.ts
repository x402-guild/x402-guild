import type { ReactNode } from 'react'

export interface BarChartItem {
	period: string
	count: number
	extra: string
}

export interface RepoTableColumn<T> {
	header: string
	align?: 'left' | 'right'
	tabularNums?: boolean
	dimmed?: boolean
	render: (row: T) => ReactNode
}

export type ChartConfig = {
	[k in string]: {
		label?: ReactNode
		icon?: React.ComponentType
	} & (
		| { color?: `hsl(${string})` | `var(--color-${string})` }
		| {
				theme: {
					light: `hsl(${string})` | `var(--color-${string})`
					dark: `hsl(${string})` | `var(--color-${string})`
				}
		  }
	)
}

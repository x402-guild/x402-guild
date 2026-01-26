export type TimeWindow = '30' | '90' | '180'

export type MetricType = 'commits' | 'prs' | 'issues' | 'repos' | 'developers'

export type ViewType = 'monthly' | 'quarterly'

export type ChartType = 'bar' | 'area'

export type TimeRange = '3' | '6' | '12'

export interface FilteredTotals {
	commits: number
	prsCreated: number
	prsMerged: number
	issues: number
	repos: number
}

export interface ChartDataPoint {
	period: string
	commits: number
	pullRequests: number
	issues: number
	repos: number
}

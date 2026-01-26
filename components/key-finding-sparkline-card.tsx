'use client'

import { Area, AreaChart, Bar, BarChart } from 'recharts'
import { type ChartConfig, ChartContainer } from '@/components/ui/chart'

interface KeyFindingSparklineCardProps {
	number: string
	title: string
	icon: React.ElementType
	chartData: { value: number }[]
	chartType?: 'area' | 'bar'
}

const chartConfig: ChartConfig = {
	value: { label: 'Value', color: 'hsl(var(--theme-accent))' },
}

export function KeyFindingSparklineCard({
	number,
	title,
	icon: Icon,
	chartData,
	chartType = 'area',
}: KeyFindingSparklineCardProps) {
	const gradientId = `sparkline-${title.replace(/\s+/g, '-').toLowerCase()}`

	return (
		<div className="flex flex-col gap-5 p-5 sm:p-8 md:p-20">
			<div className="flex flex-col gap-3">
				<Icon className="size-8 text-theme-accent shrink-0" strokeWidth={1} />
				<p className="text-3xl sm:text-4xl font-serif dark:text-white text-black tracking-lg">{number}</p>
				<h3 className="text-lg dark:text-white text-black font-serif">{title}</h3>
			</div>
			<ChartContainer config={chartConfig} className="h-16 sm:h-20 w-full">
				{chartType === 'area' ? (
					<AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
						<defs>
							<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="var(--theme-accent)" stopOpacity={0.3} />
								<stop offset="100%" stopColor="var(--theme-accent)" stopOpacity={0} />
							</linearGradient>
						</defs>
						<Area
							type="monotone"
							dataKey="value"
							stroke="var(--theme-accent)"
							strokeWidth={1.5}
							fill={`url(#${gradientId})`}
						/>
					</AreaChart>
				) : (
					<BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
						<Bar dataKey="value" fill="var(--theme-accent)" opacity={0.7} radius={[1, 1, 0, 0]} />
					</BarChart>
				)}
			</ChartContainer>
		</div>
	)
}

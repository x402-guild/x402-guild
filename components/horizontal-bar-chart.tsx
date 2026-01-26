import type { ReactNode } from 'react'
import type { BarChartItem } from '@/types'

interface HorizontalBarChartProps {
	title: string
	icon: ReactNode
	insight: ReactNode
	items: BarChartItem[]
}

export function HorizontalBarChart({ title, icon, insight, items }: HorizontalBarChartProps) {
	const maxCount = Math.max(...items.map((d) => d.count))

	return (
		<div className="flex flex-col border-b dark:border-white/10 border-zinc-300 w-full max-w-6xl mx-auto">
			<div className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
				<h3 className="text-xl sm:text-2xl font-medium font-serif">{title}</h3>

				<div className="flex items-start gap-4 p-6 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1">
					{icon}
					<p className="text-base opacity-80">{insight}</p>
				</div>
			</div>

			<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed gap-6 sm:gap-8 md:gap-10 flex flex-col w-full">
				<div className="flex flex-col gap-2 sm:gap-3">
					{items.map((item) => (
						<div key={item.period} className="flex items-center gap-2 sm:gap-4 group">
							<span className="w-16 sm:w-24 text-base sm:text-base">{item.period}</span>
							<div className="flex-1 h-8 bg-white/5 relative">
								<div
									className="h-full bg-theme-accent/60 group-hover:bg-theme-accent transition-all"
									style={{
										width: `${(item.count / maxCount) * 100}%`,
									}}
								/>
							</div>
							<span className="w-14 sm:w-20 text-right tabular-nums text-base sm:text-base">
								{item.count.toLocaleString()}
							</span>
							<span className="w-12 sm:w-16 text-right tabular-nums text-base sm:text-base opacity-60">
								{item.extra}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

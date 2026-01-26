import { ChevronRight } from 'lucide-react'

interface ListItemProps {
	title: string
	items: string[]
}

export const ListItem = ({ title, items }: ListItemProps) => {
	return (
		<div className="flex flex-col gap-4">
			<h3 className="text-lg font-medium font-serif dark:text-white text-black">{title}</h3>
			<div className="flex flex-col gap-2">
				{items.map((item, index) => (
					<div className="flex items-center gap-4" key={index}>
						<ChevronRight className="size-5 text-theme-accent shrink-0" strokeWidth={1} />
						<span className="text-lg">{item}</span>
					</div>
				))}
			</div>
		</div>
	)
}

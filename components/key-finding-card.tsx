import { icons, type LucideIcon } from 'lucide-react'

interface KeyFindingCardProps {
	number: string
	title: string
	description: string
	icon?: keyof typeof icons
}

export const KeyFindingCard = ({ number, title, description, icon }: KeyFindingCardProps) => {
	const Icon: LucideIcon | undefined = icon ? icons[icon] : undefined

	return (
		<div className="flex flex-col gap-5 p-5 sm:p-8 md:p-20">
			{Icon && <Icon className="size-8 text-theme-accent shrink-0" strokeWidth={1} />}
			<div className="flex flex-col gap-3">
				<p className="text-3xl sm:text-4xl font-serif dark:text-white text-black tracking-lg">{number}</p>
				<h3 className="text-lg dark:text-white text-black font-serif">{title}</h3>
				<p className="text-base opacity-80 leading-relaxed">{description}</p>
			</div>
		</div>
	)
}

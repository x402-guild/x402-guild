import { icons, type LucideIcon } from 'lucide-react'

interface FeatureItemProps {
	title: string
	description: string
	icon?: keyof typeof icons
}

export const FeatureItem = ({ title, description, icon }: FeatureItemProps) => {
	const Icon: LucideIcon | undefined = icon ? icons[icon] : undefined

	return (
		<div className="flex flex-col gap-5 p-5 sm:p-8 md:p-20">
			{Icon && <Icon className="size-8 text-theme-accent shrink-0" strokeWidth={1} />}
			<div className="flex flex-col gap-3">
				<h2 className="text-lg dark:text-white text-black font-serif">{title}</h2>
				<p className="text-lg opacity-80 leading-relaxed">{description}</p>
			</div>
		</div>
	)
}

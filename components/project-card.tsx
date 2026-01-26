'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { getFaviconUrl } from '@/lib/favicon-utils'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectCardProps {
	project: Project
	className?: string
	hideRightBorder?: boolean
}

export function ProjectCard({ project, className, hideRightBorder }: ProjectCardProps) {
	const faviconUrl = getFaviconUrl(project)

	return (
		<Link href={`/ecosystem/${project.slug}`}>
			<Card
				className={cn(
					'relative h-full gap-0 p-0 bg-theme-fg text-theme-bg border-l-0! border-b-0! dark:border-white/10 border-zinc-300 hover:bg-white/5 group',
					hideRightBorder && 'border-r-0!',
					className,
				)}
			>
				<div className="flex gap-4 sm:gap-6 flex-col p-5 sm:p-8 md:p-12">
					<div className="flex flex-col w-full gap-1">
						<div className="flex items-center flex-1 gap-2">
							{faviconUrl && (
								<img
									src={faviconUrl}
									alt={`${project.name} logo`}
									className="size-5 rounded-md object-contain"
									onError={(e) => {
										e.currentTarget.style.display = 'none'
									}}
								/>
							)}
							<h3 className="text-base font-serif group-hover:text-theme-accent group-hover:underline underline-offset-8">
								{project.name}
							</h3>
						</div>
					</div>

					<p className="line-clamp-2 w-full opacity-80">{project.description}</p>
				</div>
			</Card>
		</Link>
	)
}

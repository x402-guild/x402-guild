'use client'

import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from '@/components/ui/command'
import { getCategoryConfig } from '@/lib/config'
import { getProjects } from '@/lib/data'
import { cn } from '@/lib/utils'

export function CommandSearch() {
	const [open, setOpen] = useState(false)
	const router = useRouter()

	useEffect(() => {
		const down = (e: KeyboardEvent) => {
			if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault()
				setOpen((prev) => !prev)
			}
		}
		document.addEventListener('keydown', down)
		return () => document.removeEventListener('keydown', down)
	}, [])

	const projects = getProjects()

	const handleSelect = useCallback(
		(slug: string) => {
			setOpen(false)
			router.push(`/ecosystem/${slug}`)
		},
		[router],
	)

	const handleNavigate = useCallback(
		(href: string) => {
			setOpen(false)
			router.push(href)
		},
		[router],
	)

	return (
		<>
			<button
				type="button"
				onClick={() => setOpen(true)}
				className="flex h-full w-full max-w-xs items-center gap-2 border-x dark:border-white/10 border-zinc-300 px-3 text-sm text-zinc-500 hover:dark:bg-white/5 hover:bg-zinc-100"
			>
				<Search className="h-4 w-4 shrink-0" strokeWidth={1} />
				<span className="flex-1 text-left">Search projects...</span>
				<kbd className="pointer-events-none hidden select-none items-center gap-0.5 border dark:border-white/10 border-zinc-300 dark:bg-white/5 bg-theme-bg/1 px-1.5 py-0.5 font-mono text-[10px] font-medium dark:text-white/50 sm:flex">
					<span className="text-xs">&#8984;</span>K
				</kbd>
			</button>

			<CommandDialog
				open={open}
				onOpenChange={setOpen}
				title="Search Projects"
				description="Search for projects in the x402 ecosystem"
				showCloseButton={false}
			>
				<CommandInput placeholder="Search projects..." />
				<CommandList>
					<CommandEmpty>No projects found.</CommandEmpty>

					<CommandGroup heading="Pages">
						<CommandItem onSelect={() => handleNavigate('/')}>Directory</CommandItem>
						<CommandItem onSelect={() => handleNavigate('/submit')}>Submit Project</CommandItem>
					</CommandGroup>

					<CommandSeparator />

					<CommandGroup heading="Projects">
						{projects.map((project) => {
							const catConfig = getCategoryConfig(project.primaryCategory)
							const Icon = catConfig.icon
							return (
								<CommandItem
									key={project.slug}
									value={`${project.name} ${project.description} ${project.slug}`}
									onSelect={() => handleSelect(project.slug)}
								>
									<Icon className={cn('h-4 w-4 shrink-0', catConfig.textClass)} strokeWidth={1} />
									<span className="flex-1 truncate">{project.name}</span>
									<span className="text-xs dark:text-muted-foreground">{catConfig.label}</span>
								</CommandItem>
							)
						})}
					</CommandGroup>
				</CommandList>
			</CommandDialog>
		</>
	)
}

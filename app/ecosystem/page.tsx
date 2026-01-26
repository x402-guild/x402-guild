'use client'

import { AlertCircle, Filter, Grid, List } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EcosystemHero } from '@/components/ecosystem-hero'
import { FilterSidebar, MobileFilters } from '@/components/filter-sidebar'
import { ProjectCard } from '@/components/project-card'
import { SectionCTA } from '@/components/section-cta'
import { Button } from '@/components/ui/button'
import { getProjects } from '@/lib/data'
import { filterProjects } from '@/lib/projects'
import { cn } from '@/lib/utils'
import type { FilterState } from '@/types'

const projects = getProjects()

export default function EcosystemPage() {
	const [view, setView] = useState<'grid' | 'list'>('grid')
	const [search, setSearch] = useState('')
	const [filters, setFilters] = useState<FilterState>({})
	const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

	const filteredProjects = useMemo(() => {
		return filterProjects(projects, { ...filters, search })
	}, [filters, search])

	return (
		<main>
			<EcosystemHero />

			<div className="flex flex-col w-full bg-theme-fg text-theme-bg border-b dark:border-white/10 border-zinc-300">
				<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300">
					<div className="flex">
						<aside className="hidden w-64 shrink-0 lg:block sticky top-(--header-height) border-r dark:border-white/10 border-zinc-300 py-6 h-[calc(100vh-var(--header-height))] overflow-y-auto">
							<FilterSidebar filters={filters} setFilters={setFilters} projects={projects} />
						</aside>

						<div className="min-w-0 w-full flex-1">
							<div className="flex items-center justify-between border-b dark:border-white/10 border-zinc-300">
								<div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-5">
									<Button
										variant="ghost"
										size="sm"
										className="lg:hidden"
										onClick={() => setMobileFiltersOpen(true)}
										aria-label="Open filters"
									>
										<Filter className="size-4" strokeWidth={1} />
										<span className="ml-2 hidden sm:inline">Filters</span>
									</Button>
									<p className="text-base opacity-60">
										{filteredProjects.length} project
										{filteredProjects.length !== 1 ? 's' : ''} found
									</p>
								</div>

								<div className="flex items-center">
									<Button
										variant={view === 'grid' ? 'secondary' : 'ghost'}
										onClick={() => setView('grid')}
										className={cn('size-12')}
										aria-label="Grid view"
									>
										<Grid className="size-4" strokeWidth={1} />
									</Button>
									<Button
										variant={view === 'list' ? 'secondary' : 'ghost'}
										onClick={() => setView('list')}
										className={cn('size-12')}
										aria-label="List view"
									>
										<List className="size-4" strokeWidth={1} />
									</Button>
								</div>
							</div>

							{filteredProjects.length === 0 ? (
								<EmptyState
									search={search}
									onClear={() => {
										setSearch('')
										setFilters({})
									}}
								/>
							) : (
								<div className={cn(view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2' : '')}>
									{filteredProjects.map((project, index) => (
										<ProjectCard
											key={project.slug}
											project={project}
											hideRightBorder={index % 2 === 1}
										/>
									))}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>

			<SectionCTA />

			<MobileFilters
				filters={filters}
				setFilters={setFilters}
				projects={projects}
				open={mobileFiltersOpen}
				onClose={() => setMobileFiltersOpen(false)}
			/>
		</main>
	)
}

function EmptyState({ search, onClear }: { search: string; onClear: () => void }) {
	return (
		<div className="py-20 text-center">
			<AlertCircle className="mx-auto mb-4 h-12 w-12 opacity-30" />
			<h3 className="mb-2 text-lg font-medium opacity-60">No projects found</h3>
			<p className="mb-4 text-base opacity-40">
				{search ? `No results for "${search}"` : 'Try adjusting your filters'}
			</p>
			<Button variant="outline" onClick={onClear}>
				Clear filters
			</Button>
		</div>
	)
}

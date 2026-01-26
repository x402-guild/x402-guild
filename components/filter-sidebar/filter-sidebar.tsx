'use client'

import { ChevronDown, ChevronRight, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { CATEGORIES, NETWORKS, READINESS_CONFIG, ROLES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { FilterState, Project } from '@/types'

export interface FilterSidebarProps {
	filters: FilterState
	setFilters: (filters: FilterState) => void
	projects: Project[]
	className?: string
}

export function FilterSidebar({ filters, setFilters, projects, className }: FilterSidebarProps) {
	const [expanded, setExpanded] = useState({
		category: true,
		network: true,
		readiness: true,
		role: true,
	})

	const toggle = (key: keyof typeof expanded) => {
		setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
	}

	const updateFilter = (key: 'category' | 'network' | 'readiness' | 'role', value: string) => {
		const current = filters[key]
		setFilters({
			...filters,
			[key]: current?.includes(value)
				? current.filter((v) => v !== value)
				: [...(current || []), value],
		})
	}

	const clearFilters = () => setFilters({})

	const hasFilters = Object.entries(filters).some(([key, value]) => {
		if (key === 'openSource') return value === true
		return Array.isArray(value) && value.length > 0
	})

	const activeCount = Object.entries(filters).reduce((acc, [key, value]) => {
		if (key === 'openSource' && value === true) return acc + 1
		if (Array.isArray(value)) return acc + value.length
		return acc
	}, 0)

	const counts = useMemo(
		() => ({
			category: Object.fromEntries(
				CATEGORIES.map((c) => [c.value, projects.filter((p) => p.primaryCategory === c.value).length]),
			),
			network: Object.fromEntries(
				NETWORKS.slice(0, 7).map((n) => [n.value, projects.filter((p) => p.networks?.includes(n.value)).length]),
			),
			readiness: Object.fromEntries(
				Object.keys(READINESS_CONFIG).map((k) => [k, projects.filter((p) => p.readiness === k).length]),
			),
			role: Object.fromEntries(
				ROLES.map((r) => [r.value, projects.filter((p) => p.roles?.includes(r.value)).length]),
			),
		}),
		[projects],
	)

	return (
		<div className={cn('px-7 pb-7 h-full', className)}>
			<div className="mb-4 flex items-center justify-between">
				<h3 className="flex items-center gap-2 text-lg font-serif">
					{activeCount > 0 && (
						<span className="flex h-5 w-5 items-center justify-center bg-theme-bg text-xs text-theme-fg">
							{activeCount}
						</span>
					)}
				</h3>
				{hasFilters && (
					<Button
						variant="outline"
						size="sm"
						onClick={clearFilters}
						className="h-auto px-2 py-1 text-xs opacity-40 hover:opacity-100"
					>
						<X className="h-3 w-3" strokeWidth={1} />
						Clear
					</Button>
				)}
			</div>

			<div className="space-y-10 pb-10">
				<FilterSection
					title="Category"
					expanded={expanded.category}
					onToggle={() => toggle('category')}
				>
					{CATEGORIES.map((cat) => (
						<FilterCheckbox
							key={cat.value}
							checked={filters.category?.includes(cat.value) || false}
							onChange={() => updateFilter('category', cat.value)}
							count={counts.category[cat.value]}
						>
							{cat.label}
						</FilterCheckbox>
					))}
				</FilterSection>

				<FilterSection
					title="Network"
					expanded={expanded.network}
					onToggle={() => toggle('network')}
				>
					{NETWORKS.slice(0, 7).map((net) => (
						<FilterCheckbox
							key={net.value}
							checked={filters.network?.includes(net.value) || false}
							onChange={() => updateFilter('network', net.value)}
							count={counts.network[net.value]}
						>
							<span className="h-2 w-2" style={{ backgroundColor: net.color }} />
							{net.label}
						</FilterCheckbox>
					))}
				</FilterSection>

				<FilterSection
					title="Readiness"
					expanded={expanded.readiness}
					onToggle={() => toggle('readiness')}
				>
					{Object.entries(READINESS_CONFIG).map(([key, config]) => (
						<FilterCheckbox
							key={key}
							checked={filters.readiness?.includes(key) || false}
							onChange={() => updateFilter('readiness', key)}
							count={counts.readiness[key]}
						>
							<config.icon className="h-4 w-4" strokeWidth={1} />
							{config.label}
						</FilterCheckbox>
					))}
				</FilterSection>

				<FilterSection title="Role" expanded={expanded.role} onToggle={() => toggle('role')}>
					{ROLES.map((role) => (
						<FilterCheckbox
							key={role.value}
							checked={filters.role?.includes(role.value) || false}
							onChange={() => updateFilter('role', role.value)}
							count={counts.role[role.value]}
						>
							{role.label}
						</FilterCheckbox>
					))}
				</FilterSection>

				<div>
					<Label className="flex cursor-pointer items-center gap-2 py-1 text-base font-normal opacity-60 hover:opacity-100">
						<Checkbox
							checked={filters.openSource || false}
							onCheckedChange={() => setFilters({ ...filters, openSource: !filters.openSource })}
						/>
						Open Source Only
					</Label>
				</div>
			</div>
		</div>
	)
}

interface FilterSectionProps {
	title: string
	expanded: boolean
	onToggle: () => void
	children: React.ReactNode
}

function FilterSection({ title, expanded, onToggle, children }: FilterSectionProps) {
	return (
		<div>
			<button
				type="button"
				onClick={onToggle}
				className="mb-6 flex w-full items-center justify-between text-base font-serif"
			>
				{title}
				{expanded ? (
					<ChevronDown className="h-4 w-4" strokeWidth={1} />
				) : (
					<ChevronRight className="h-4 w-4" strokeWidth={1} />
				)}
			</button>
			{expanded && <div className="space-y-1">{children}</div>}
		</div>
	)
}

interface FilterCheckboxProps {
	checked: boolean
	onChange: () => void
	count: number
	children: React.ReactNode
}

function FilterCheckbox({ checked, onChange, count, children }: FilterCheckboxProps) {
	return (
		<Label className="flex cursor-pointer items-center gap-2 py-1 text-base font-normal opacity-60 hover:opacity-100">
			<Checkbox checked={checked} onCheckedChange={() => onChange()} />
			<span className="flex flex-1 items-center gap-2">{children}</span>
			<span className="text-xs tabular-nums opacity-60">{count}</span>
		</Label>
	)
}

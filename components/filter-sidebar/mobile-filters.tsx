'use client'

import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from '@/components/ui/sheet'
import { FilterSidebar, type FilterSidebarProps } from './filter-sidebar'

interface MobileFiltersProps extends FilterSidebarProps {
	open: boolean
	onClose: () => void
}

export function MobileFilters({
	filters,
	setFilters,
	projects,
	open,
	onClose,
}: MobileFiltersProps) {
	return (
		<Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
			<SheetContent
				side="bottom"
				className="max-h-[80vh] overflow-y-auto lg:hidden bg-theme-fg text-theme-bg dark:border-white/10 border-zinc-300"
			>
				<SheetHeader>
					<SheetTitle>Filters</SheetTitle>
					<SheetDescription className="sr-only">
						Filter projects by category, network, readiness, and more
					</SheetDescription>
				</SheetHeader>
				<div className="px-4 pb-4">
					<FilterSidebar
						filters={filters}
						setFilters={setFilters}
						projects={projects}
						className="border-0 bg-transparent p-0 shadow-none"
					/>
				</div>
			</SheetContent>
		</Sheet>
	)
}

'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { parseAsStringLiteral, useQueryState } from 'nuqs'
import { useRef } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { StackFacilitators } from './stack-facilitators'
import { StackIdentity } from './stack-identity'
import { StackProtocolRoles } from './stack-protocol-roles'
import { StackSecurity } from './stack-security'

const tabValues = ['protocol', 'facilitators', 'identity', 'security'] as const
type TabValue = (typeof tabValues)[number]

const tabs: { value: TabValue; label: string }[] = [
	{ value: 'protocol', label: 'Protocol & Roles' },
	{ value: 'facilitators', label: 'Facilitators' },
	{ value: 'identity', label: 'Identity' },
	{ value: 'security', label: 'Security' },
]

export function StackTabs() {
	const [activeTab, setActiveTab] = useQueryState(
		'section',
		parseAsStringLiteral(tabValues).withDefault('protocol'),
	)

	const tabsRef = useRef<HTMLDivElement>(null)

	const currentIndex = tabValues.indexOf(activeTab)
	const prevTab = currentIndex > 0 ? tabs[currentIndex - 1] : null
	const nextTab = currentIndex < tabs.length - 1 ? tabs[currentIndex + 1] : null

	const scrollToTabs = () => {
		tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	const handleTabChange = (value: string) => {
		setActiveTab(value as TabValue)
		requestAnimationFrame(() => {
			scrollToTabs()
		})
	}

	const handleNavClick = (tab: TabValue) => {
		setActiveTab(tab)
		requestAnimationFrame(() => {
			scrollToTabs()
		})
	}

	return (
		<div className="flex flex-col w-full bg-theme-fg text-theme-bg">
			<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300">
				<Tabs
					ref={tabsRef}
					value={activeTab}
					onValueChange={handleTabChange}
					className="w-full scroll-mt-(--header-height)"
				>
					<div className="sticky top-(--header-height) bg-theme-fg z-10 border-b dark:border-white/10 border-zinc-300">
						<TabsList className="w-full sm:w-auto overflow-x-auto overflow-y-hidden">
							{tabs.map((tab) => (
								<TabsTrigger key={tab.value} value={tab.value} className="py-6 font-normal w-full">
									{tab.label}
								</TabsTrigger>
							))}
						</TabsList>
					</div>

					<TabsContent value="protocol" className="mt-0">
						<StackProtocolRoles />
					</TabsContent>

					<TabsContent value="facilitators" className="mt-0">
						<StackFacilitators />
					</TabsContent>

					<TabsContent value="identity" className="mt-0">
						<StackIdentity />
					</TabsContent>

					<TabsContent value="security" className="mt-0">
						<StackSecurity />
					</TabsContent>

					<div className="flex items-stretch w-full border-y dark:border-white/10 border-zinc-300">
						<button
							type="button"
							onClick={() => prevTab && handleNavClick(prevTab.value)}
							disabled={!prevTab}
							className="flex-1 flex items-center gap-3 px-5 py-4 sm:px-8 sm:py-5 md:px-20 text-sm sm:text-base font-normal border-r dark:border-white/10 border-zinc-300 transition-colors hover:dark:bg-white/5 hover:bg-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
						>
							<ArrowLeft className="size-4" strokeWidth={1} />
							<span className="flex flex-col items-start">
								<span className="text-sm opacity-60">Previous</span>
								<span>{prevTab?.label ?? 'None'}</span>
							</span>
						</button>
						<button
							type="button"
							onClick={() => nextTab && handleNavClick(nextTab.value)}
							disabled={!nextTab}
							className="flex-1 flex items-center justify-end gap-3 px-5 py-4 sm:px-8 sm:py-5 md:px-20 text-sm sm:text-base font-normal transition-colors hover:dark:bg-white/5 hover:bg-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
						>
							<span className="flex flex-col items-end">
								<span className="text-base opacity-60">Next</span>
								<span>{nextTab?.label ?? 'None'}</span>
							</span>
							<ArrowRight className="size-4" strokeWidth={1} />
						</button>
					</div>
				</Tabs>
			</div>
		</div>
	)
}

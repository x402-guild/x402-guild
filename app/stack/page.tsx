import { Suspense } from 'react'
import { SectionCTA } from '@/components/section-cta'
import { StackHero } from '@/components/stack-hero'
import { StackTabs } from '@/components/stack-tabs'

export default function StackPage() {
	return (
		<main>
			<StackHero />
			<Suspense>
				<StackTabs />
			</Suspense>
			<SectionCTA />
		</main>
	)
}

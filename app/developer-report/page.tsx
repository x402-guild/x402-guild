import { Suspense } from 'react'
import { DeveloperHero } from '@/components/developer-hero'
import { DeveloperTabs } from '@/components/developer-tabs'
import { SectionCTA } from '@/components/section-cta'

export default function DevelopersPage() {
	return (
		<main>
			<DeveloperHero />
			<Suspense>
				<DeveloperTabs />
			</Suspense>
			<SectionCTA />
		</main>
	)
}

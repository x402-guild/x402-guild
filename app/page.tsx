import { Suspense } from 'react'
import { DeveloperChartsGrid } from '@/components/developer-charts-grid'
import { HomeHero } from '@/components/home-hero'
import { SectionCTA } from '@/components/section-cta'
import { SectionExecutiveSummary } from '@/components/section-executive-summary'
import { SectionHowToUse } from '@/components/section-how-to-use'
import { SectionKeyFindings } from '@/components/section-key-findings'

export default function HomePage() {
	return (
		<main>
			<HomeHero />
			<SectionExecutiveSummary />
			<Suspense>
				<DeveloperChartsGrid className="border-x dark:border-white/10 border-zinc-300" />
			</Suspense>
			<SectionKeyFindings />
			<SectionHowToUse />
			<SectionCTA />
		</main>
	)
}

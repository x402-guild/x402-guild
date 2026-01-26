import { MethodologyContent } from '@/components/methodology-content'
import { MethodologyHero } from '@/components/methodology-hero'
import { SectionCTA } from '@/components/section-cta'

export default function MethodologyPage() {
	return (
		<main>
			<MethodologyHero />
			<MethodologyContent />
			<SectionCTA />
		</main>
	)
}

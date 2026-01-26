import type { Project } from '@/types'
import { faviconMap } from './favicons'

/**
 * Get favicon URL for a project.
 * Checks in order: manual favicon override, pre-fetched favicon map, fallback based on website URL.
 */
export function getFaviconUrl(project: Pick<Project, 'slug' | 'links'>): string {
	if (project.links?.favicon) {
		return project.links.favicon
	}

	if (faviconMap[project.slug]) {
		return faviconMap[project.slug]
	}

	const websiteUrl =
		project.links?.website ?? project.links?.documentation ?? project.links?.repository
	if (!websiteUrl) return ''

	try {
		const urlObj = new URL(websiteUrl)
		if (urlObj.hostname === 'github.com' || urlObj.hostname === 'www.github.com') {
			return 'https://github.com/favicon.ico'
		}
		return `${websiteUrl}/favicon.ico`
	} catch {
		return ''
	}
}

import catalogJson from '@/data/catalog.json'
import type { ProjectsCatalog } from '@/types'

export const catalogData: ProjectsCatalog = catalogJson as ProjectsCatalog

export function getProjects() {
	return catalogData.projects
}

export function getProjectBySlug(slug: string) {
	return catalogData.projects.find((p) => p.slug === slug)
}

export function getCatalogMeta() {
	return {
		schemaVersion: catalogData.schemaVersion,
		lastUpdated: catalogData.lastUpdated,
		reportVersion: catalogData.reportVersion,
		totalProjects: catalogData.projects.length,
	}
}

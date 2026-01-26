import type { Project } from '@/types'
import { CATEGORIES, NETWORKS, READINESS_CONFIG } from './constants'

export function filterProjects(
	projects: Project[],
	filters: {
		search?: string
		category?: string[]
		network?: string[]
		readiness?: string[]
		openSource?: boolean
		role?: string[]
	},
): Project[] {
	return projects.filter((project) => {
		if (filters.search) {
			const searchLower = filters.search.toLowerCase()
			const matches =
				project.name.toLowerCase().includes(searchLower) ||
				project.description.toLowerCase().includes(searchLower) ||
				project.slug.toLowerCase().includes(searchLower)
			if (!matches) return false
		}

		if (filters.category && filters.category.length > 0) {
			if (!filters.category.includes(project.primaryCategory)) return false
		}

		if (filters.network && filters.network.length > 0) {
			if (!project.networks?.some((n) => filters.network!.includes(n))) return false
		}

		if (filters.readiness && filters.readiness.length > 0) {
			if (!filters.readiness.includes(project.readiness)) return false
		}

		if (filters.openSource && !project.maturitySignals?.isOpenSource) return false

		if (filters.role && filters.role.length > 0) {
			if (!project.roles?.some((r) => filters.role!.includes(r))) return false
		}

		return true
	})
}

export function getProjectStats(projects: Project[]) {
	const byCategory = CATEGORIES.map((cat) => ({
		...cat,
		count: projects.filter((p) => p.primaryCategory === cat.value).length,
	}))

	const byReadiness = Object.entries(READINESS_CONFIG).map(([key, config]) => ({
		key,
		...config,
		count: projects.filter((p) => p.readiness === key).length,
	}))

	const networkCounts = NETWORKS.map((net) => ({
		...net,
		count: projects.filter((p) => p.networks?.includes(net.value)).length,
	})).sort((a, b) => b.count - a.count)

	const openSource = projects.filter((p) => p.maturitySignals?.isOpenSource).length
	const withProduction = projects.filter((p) => p.maturitySignals?.hasProductionUsers).length
	const verified = projects.filter((p) => p.verification?.status === 'verified').length

	return {
		total: projects.length,
		byCategory,
		byReadiness,
		networkCounts,
		openSource,
		withProduction,
		verified,
	}
}

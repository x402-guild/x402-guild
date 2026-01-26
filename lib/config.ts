import type { Category } from '@/types'
import { CATEGORIES, NETWORKS, READINESS_CONFIG, ROLES } from './constants'

export function getCategoryConfig(category: Category) {
	return CATEGORIES.find((c) => c.value === category) || CATEGORIES[0]
}

export function getNetworkConfig(network: string) {
	return NETWORKS.find((n) => n.value === network)
}

export function getReadinessConfig(readiness: string) {
	return READINESS_CONFIG[readiness as keyof typeof READINESS_CONFIG]
}

export function getRoleLabel(role: string) {
	return ROLES.find((r) => r.value === role)?.label || role
}

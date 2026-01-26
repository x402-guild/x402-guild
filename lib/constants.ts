import categoriesJson from '@/data/config/categories.json'
import networksJson from '@/data/config/networks.json'
import optionsJson from '@/data/config/options.json'
import readinessJson from '@/data/config/readiness.json'
import rolesJson from '@/data/config/roles.json'
import type {
	Category,
	CategoryConfig,
	CategoryJsonItem,
	ComplexityConfig,
	ComplexityLevel,
	IconName,
	NetworkConfig,
	Readiness,
	ReadinessConfig,
	ReadinessJsonItem,
	Role,
	RoleConfig,
} from '@/types'
import { getIcon } from './icon-map'

export const CATEGORIES: CategoryConfig[] = (categoriesJson as CategoryJsonItem[]).map((item) => ({
	...item,
	value: item.value as Category,
	icon: getIcon(item.icon as IconName),
}))

export const NETWORKS: NetworkConfig[] = networksJson

export const READINESS_CONFIG: Record<Readiness, ReadinessConfig> = Object.fromEntries(
	Object.entries(readinessJson as Record<string, ReadinessJsonItem>).map(([key, value]) => [
		key,
		{
			...value,
			icon: getIcon(value.icon as IconName),
		},
	]),
) as Record<Readiness, ReadinessConfig>

export const ROLES: RoleConfig[] = (rolesJson as { value: string; label: string }[]).map(
	(item) => ({
		...item,
		value: item.value as Role,
	}),
)

export const COMPLEXITY_OPTIONS: ComplexityConfig[] = (
	optionsJson.complexity as { value: string; label: string; time: string }[]
).map((item) => ({
	...item,
	value: item.value as ComplexityLevel,
}))

export const SDK_OPTIONS = optionsJson.sdks as readonly string[]

export const DOCUMENTATION_QUALITY_OPTIONS = optionsJson.documentationQuality as readonly string[]

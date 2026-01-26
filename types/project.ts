export type Category =
	| 'client-integration'
	| 'service-endpoint'
	| 'infrastructure-tooling'
	| 'facilitator'
	| 'learning-community'

export type Role =
	| 'buyer-client'
	| 'seller-server'
	| 'facilitator'
	| 'discovery'
	| 'wallet-key-management'
	| 'agent-runtime-bridge'

export type Readiness = 'production' | 'testnet' | 'experimental' | 'deprecated' | 'stalled'

export type IntegrationSide = 'client' | 'server' | 'both' | 'infrastructure'

export type ComplexityLevel = 'trivial' | 'simple' | 'moderate' | 'complex' | 'custom'

export type TimeLabel = 'under-1-hour' | '1-2-days' | '1-2-weeks' | 'custom'

export type DocumentationQuality = 'comprehensive' | 'adequate' | 'minimal' | 'none'

export type OssActivityLevel = 'active' | 'maintained' | 'inactive' | 'archived' | 'unknown'

export type VerificationStatus = 'verified' | 'stale' | 'pending' | 'unverified'

export interface IntegrationComplexity {
	level?: ComplexityLevel
	estimatedTime?: string
	timeLabel?: TimeLabel
}

export interface DeveloperSupport {
	sdks?: string[]
	hasMiddleware?: boolean
	sampleRepositories?: string[]
	documentationQuality?: DocumentationQuality
}

export interface X402Integration {
	supported?: boolean
	supportedSides?: ('client' | 'server')[]
	facilitatorRequired?: boolean
	facilitatorName?: string
	specVersion?: string
}

export interface MaturitySignals {
	environment?: 'mainnet' | 'testnet' | 'both' | 'unknown'
	lastReleaseDate?: string
	isOpenSource?: boolean
	ossActivityLevel?: OssActivityLevel
	hasProductionUsers?: boolean
}

export interface Security {
	replayProtection?: string
	receiptLogging?: boolean
	spendControls?: boolean
	auditStatus?: 'audited' | 'in-progress' | 'planned' | 'none' | 'unknown'
	notes?: string[]
}

export interface Links {
	website?: string
	documentation?: string
	repository?: string
	demo?: string
	changelog?: string
	favicon?: string
}

export interface Verification {
	status: VerificationStatus
	lastVerified: string
	verifiedFrom?: string[]
	verifiedBy?: string
	nextVerificationDue?: string
	notes?: string
}

export interface Project {
	slug: string
	name: string
	description: string
	summary?: string
	primaryCategory: Category
	secondaryCategories?: Category[]
	roles: Role[]
	integrationSide?: IntegrationSide
	paymentSurfaces?: string[]
	networks?: string[]
	assets?: string[]
	settlementModel?: string
	readiness: Readiness
	targetAudience?: string[]
	integrationComplexity?: IntegrationComplexity
	developerSupport?: DeveloperSupport
	x402Integration?: X402Integration
	maturitySignals?: MaturitySignals
	security?: Security
	dependencies?: string[]
	knownIssues?: string[]
	integrationRecipe?: {
		available: boolean
		url?: string
		description?: string
	}
	links?: Links
	verification: Verification
	sources?: string[]
}

export interface ProjectsCatalog {
	schemaVersion: string
	lastUpdated: string
	reportVersion?: string
	changelog?: {
		date: string
		version: string
		changes: string[]
	}[]
	projects: Project[]
}

export interface SubmissionData extends Partial<Project> {
	_submission?: {
		submittedAt: string
		submitterName?: string
		submitterEmail?: string
		notes?: string
		status: 'pending' | 'approved' | 'rejected'
	}
}

// Config types (used by lib/constants.ts)

export interface CategoryConfig {
	value: Category
	label: string
	icon: import('lucide-react').LucideIcon
	color: string
	bgClass: string
	textClass: string
	borderClass: string
}

export interface NetworkConfig {
	value: string
	label: string
	color: string
	icon?: string
}

export interface ReadinessConfig {
	label: string
	color: string
	bgClass: string
	icon: import('lucide-react').LucideIcon
}

export interface RoleConfig {
	value: Role
	label: string
}

export interface ComplexityConfig {
	value: ComplexityLevel
	label: string
	time: string
}

// JSON shape types (used for parsing config JSON)

export interface CategoryJsonItem {
	value: string
	label: string
	icon: string
	color: string
	bgClass: string
	textClass: string
	borderClass: string
}

export interface ReadinessJsonItem {
	label: string
	color: string
	bgClass: string
	icon: string
}

// Icon types

export type { IconName } from '@/lib/icon-map'

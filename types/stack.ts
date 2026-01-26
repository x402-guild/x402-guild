export interface BenefitOrTradeoff {
	title: string
	description: string
}

export interface StackFacilitatorsData {
	benefits: BenefitOrTradeoff[]
	tradeoffs: BenefitOrTradeoff[]
}

export interface RoleJson {
	icon: string
	title: string
	description: string
}

export interface StackRolesData {
	roles: RoleJson[]
	checklist: string[]
}

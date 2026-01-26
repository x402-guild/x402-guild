import {
	ArrowRight,
	BarChart,
	BookOpen,
	Check,
	CircleAlert,
	CircleCheck,
	CircleDot,
	CircleMinus,
	CircleX,
	Code,
	Cpu,
	CreditCard,
	Database,
	Disc2,
	FileCheck,
	FileCode,
	FlaskConical,
	GitGraph,
	Home,
	Layers,
	Lock,
	type LucideIcon,
	Package,
	Plug,
	Server,
	Shield,
	User,
	UserCheck,
	Wallet,
	Workflow,
	Zap,
} from 'lucide-react'

export const iconMap = {
	// Header navigation
	Home,
	Layers,
	Disc2,
	GitGraph,
	Cpu,
	// Categories (original)
	Code,
	Server,
	Zap,
	Wallet,
	BookOpen,
	// Categories (extended)
	Shield,
	FileCheck,
	FileCode,
	Package,
	CreditCard,
	Plug,
	Lock,
	Database,
	BarChart,
	UserCheck,
	// Readiness
	CircleCheck,
	CircleDot,
	FlaskConical,
	CircleX,
	CircleMinus,
	// Content
	User,
	Workflow,
	Check,
	ArrowRight,
	CircleAlert,
} as const

export type IconName = keyof typeof iconMap

export function getIcon(name: IconName): LucideIcon {
	return iconMap[name]
}

'use client'

import type { VariantProps } from 'class-variance-authority'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { useState } from 'react'
import { CommandSearch } from '@/components/command-search'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button, type buttonVariants } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import headerMenuJson from '@/data/navigation/header.json'
import { getIcon } from '@/lib/icon-map'
import type { IconName } from '@/types'

type MenuItem = React.ComponentProps<'button'> &
	VariantProps<typeof buttonVariants> & {
		label: string
		href: string
		icon: React.ElementType
	}

interface MenuItemJson {
	label: string
	href: string
	icon: string
	variant: string
}

const MENU_ITEMS_LEFT: MenuItem[] = (headerMenuJson as MenuItemJson[]).map((item) => ({
	label: item.label,
	href: item.href,
	icon: getIcon(item.icon as IconName),
	variant: item.variant as VariantProps<typeof buttonVariants>['variant'],
}))

export function Header() {
	const pathname = usePathname()
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const { theme } = useTheme()
	const accentColor = theme === 'dark' ? 'black' : 'white'

	return (
		<header className="sticky top-0 z-50 bg-theme-fg text-theme-bg border-y dark:border-white/10 border-zinc-300 h-(--header-height)">
			<div className="w-full h-full">
				<div className="flex items-center gap-4 h-full w-full">
					<div className="flex flex-1 justify-start px-2 gap-2 h-full items-center">
						<Link href="/" className="shrink-0">
							<Logo accentColor={accentColor} className="dark:text-white text-black" />
						</Link>
						<CommandSearch />
					</div>

					{/* Desktop Navigation */}
					<div className="hidden md:flex flex-1 justify-end items-center h-full">
						{MENU_ITEMS_LEFT.map((item) => {
							const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)

							return (
								<Link
									href={item.href}
									key={item.href}
									className={`text-sm transition-colors inline-flex items-center px-5 h-full border-r dark:border-white/10 border-zinc-300 last:border-r-0 first:border-l gap-2 ${
										isActive ? 'text-theme-accent bg-white/5' : 'hover:text-theme-accent'
									}`}
									aria-current={isActive ? 'page' : undefined}
								>
									<item.icon className="h-4 w-4" strokeWidth={1} aria-hidden="true" />
									<span className="hidden sm:inline">{item.label}</span>
									<span className="sr-only sm:hidden">{item.label}</span>
								</Link>
							)
						})}

						<ThemeToggle />
					</div>

					{/* Mobile Menu Button */}
					<div className="md:hidden flex items-center gap-1 mr-2 h-full">
						<Button
							variant="ghost"
							size="sm"
							className="md:hidden"
							onClick={() => setMobileMenuOpen(true)}
							aria-label="Open menu"
						>
							<Menu className="h-5 w-5" strokeWidth={1} />
						</Button>
					</div>

					{/* Mobile Menu Sheet */}
					<Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
						<SheetContent
							side="right"
							className="bg-theme-fg text-theme-bg dark:border-white/10 border-zinc-300 w-64 sm:w-72"
						>
							<SheetHeader className="border-b dark:border-white/10 border-zinc-300 pb-4">
								<SheetTitle className="text-theme-bg">Navigation</SheetTitle>
							</SheetHeader>
							<nav className="flex flex-col py-4">
								{MENU_ITEMS_LEFT.map((item) => {
									const isActive =
										item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)

									return (
										<SheetClose asChild key={item.href}>
											<Link
												href={item.href}
												className={`flex items-center gap-3 px-4 py-3 text-base transition-colors ${
													isActive
														? 'text-theme-accent bg-white/5'
														: 'hover:text-theme-accent hover:bg-white/5'
												}`}
												aria-current={isActive ? 'page' : undefined}
											>
												<item.icon className="h-5 w-5" strokeWidth={1} aria-hidden="true" />
												{item.label}
											</Link>
										</SheetClose>
									)
								})}
							</nav>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	)
}

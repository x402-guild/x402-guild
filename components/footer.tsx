'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import footerLinksJson from '@/data/navigation/footer.json'
import { Logo } from './logo'

interface FooterLink {
	label: string
	href: string
	external?: boolean
}

interface FooterSection {
	title: string
	links: FooterLink[]
}

const FOOTER_LINKS: FooterSection[] = footerLinksJson as FooterSection[]

export const Footer = () => {
	const { theme } = useTheme()

	return (
		<footer className="flex flex-col w-full bg-theme-fg border-y dark:border-white/10 border-zinc-300 text-theme-bg">
			<div className="w-full max-w-6xl border-x dark:border-white/10 border-zinc-300 mx-auto px-5 sm:px-8 md:pl-20 md:pr-0">
				<div className="flex flex-col md:flex-row gap-8 md:gap-12">
					<div className="flex flex-col gap-6 w-full md:w-2/3 py-10">
						<div className="flex">
							<Logo
								className="h-15 w-auto dark:text-white text-black"
								accentColor={theme === 'dark' ? 'black' : 'white'}
							/>
						</div>
					</div>

					<div className="flex flex-col sm:flex-row justify-start md:justify-end w-full">
						{FOOTER_LINKS.map((section) => (
							<div
								key={section.title}
								className="flex px-0 sm:px-8 md:px-20 flex-col gap-4 border-l-0 md:border-l py-6 md:py-10 dark:border-white/10 border-zinc-300"
							>
								<span className="text-sm font-medium uppercase tracking-sm">{section.title}</span>
								<ul className="flex flex-col gap-3">
									{section.links.map((link) => (
										<li key={link.label}>
											<Link
												href={link.href}
												className="text-base hover:text-theme-accent transition-colors inline-flex items-center gap-1 opacity-80 hover:opacity-100"
												{...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
											>
												{link.label}
												{link.external && (
													<ArrowRight className="h-3 w-3 -rotate-45" strokeWidth={1} />
												)}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</div>
		</footer>
	)
}

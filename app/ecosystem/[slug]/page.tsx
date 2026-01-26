import {
	AlertTriangle,
	ArrowLeft,
	Check,
	ExternalLink,
	Eye,
	FileText,
	GitBranch,
	Globe,
	Info,
} from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectionCTA } from '@/components/section-cta'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { getCategoryConfig, getNetworkConfig, getRoleLabel } from '@/lib/config'
import { getProjectBySlug, getProjects } from '@/lib/data'
import { getFaviconUrl } from '@/lib/favicon-utils'
import { cn } from '@/lib/utils'

interface ProjectPageProps {
	params: Promise<{ slug: string }>
}

export function generateStaticParams() {
	const projects = getProjects()
	return projects.map((project) => ({
		slug: project.slug,
	}))
}

export async function generateMetadata({ params }: ProjectPageProps) {
	const { slug } = await params
	const project = getProjectBySlug(slug)
	if (!project) return {}

	return {
		title: `${project.name} | x402 Directory`,
		description: project.description,
	}
}

export default async function ProjectPage({ params }: ProjectPageProps) {
	const { slug } = await params
	const project = getProjectBySlug(slug)

	if (!project) {
		notFound()
	}

	const faviconUrl = getFaviconUrl(project)

	getCategoryConfig(project.primaryCategory)

	return (
		<main>
			<div className="max-w-6xl w-full border-x border-b dark:border-white/10 border-zinc-300 mx-auto relative">
				<Button variant="ghost" asChild>
					<Link
						href="/ecosystem"
						className="inline-flex items-center gap-2 w-fit border-r dark:border-white/10 border-zinc-300"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to Ecosystem
					</Link>
				</Button>
			</div>

			<div className="flex flex-col w-full bg-theme-fg text-theme-bg border-b dark:border-white/10 border-zinc-300">
				<div className="max-w-6xl w-full border-x py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 dark:border-white/10 border-zinc-300 mx-auto flex flex-col gap-6 sm:gap-8 md:gap-10 relative">
					<div className="flex flex-col gap-6 sm:gap-8">
						<div className="flex items-start gap-4 sm:gap-5">
							<div className="flex flex-col gap-4 sm:gap-5">
								<div className="flex items-center gap-3">
									{faviconUrl && (
										<img
											src={faviconUrl}
											alt={`${project.name} logo`}
											className="size-12 object-contain"
										/>
									)}
									<h1 className="text-2xl sm:text-3xl md:text-5xl leading-tight font-medium font-serif tracking-xl">
										{project.name}
									</h1>
								</div>
								<div className="flex flex-wrap items-center gap-3">
									<Badge variant="secondary">{project.primaryCategory}</Badge>
									<Badge variant="secondary">
										<span>{project.readiness}</span>
									</Badge>
								</div>
							</div>
						</div>

						<p className="text-lg opacity-80 max-w-3xl leading-relaxed">
							{project.summary ?? project.description}
						</p>
					</div>

					{project.links && (
						<div className="flex flex-wrap gap-3">
							{project.links.website && (
								<Button size="lg" variant="outline" asChild>
									<a href={project.links.website} target="_blank" rel="noopener noreferrer">
										<Globe className="h-4 w-4" />
										Website
									</a>
								</Button>
							)}
							{project.links.documentation && (
								<Button size="lg" variant="outline" asChild>
									<a href={project.links.documentation} target="_blank" rel="noopener noreferrer">
										<FileText className="h-4 w-4" />
										Docs
									</a>
								</Button>
							)}
							{project.links.repository && (
								<Button size="lg" variant="outline" asChild>
									<a href={project.links.repository} target="_blank" rel="noopener noreferrer">
										<GitBranch className="h-4 w-4" />
										GitHub
									</a>
								</Button>
							)}
							{project.links.demo && (
								<Button size="lg" variant="accent" asChild>
									<a href={project.links.demo} target="_blank" rel="noopener noreferrer">
										<Eye className="h-4 w-4" />
										Demo
									</a>
								</Button>
							)}
						</div>
					)}

					<div className="flex flex-col">
						{project.verification.status === 'verified' && (
							<span className="capitalize text-base font-mono opacity-60">
								Last verified on {project.verification.lastVerified}
							</span>
						)}
					</div>
				</div>
			</div>

			<div className="flex flex-col w-full bg-theme-fg text-theme-bg">
				<div className="max-w-6xl w-full mx-auto border-x dark:border-white/10 border-zinc-300">
					<ContentSection title="What It Is">
						<p className="text-lg opacity-80 leading-relaxed">{project.description}</p>
					</ContentSection>

					<ContentSection title="How It Fits in x402" className="p-0!">
						<div className="grid grid-cols-1 md:grid-cols-2 relative">
							<div className="flex flex-col gap-3 px-5 py-8 border-b dark:border-white/10 border-zinc-300 md:border-b-0 sm:px-8 sm:py-12 md:px-20 md:py-16">
								<Tooltip>
									<TooltipTrigger>
										<div className="flex items-center gap-2">
											<span className="opacity-50 tracking-wide">Protocol Role</span>
											<Info className="h-4 w-4 text-theme-accent" />
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>The functional role this project plays in an x402 interaction</p>
									</TooltipContent>
								</Tooltip>

								<div className="flex flex-wrap gap-2">
									{project.roles && project.roles.length > 0 ? (
										project.roles.map((role) => (
											<Badge key={role} variant="secondary">
												{getRoleLabel(role)}
											</Badge>
										))
									) : (
										<span className="text-lg">{'{{role}}'}</span>
									)}
								</div>
							</div>

							<div className="flex flex-col gap-3 px-5 py-8 border-b dark:border-white/10 border-zinc-300 md:border-b-0 sm:px-8 sm:py-12 md:px-20 md:py-16">
								<Tooltip>
									<TooltipTrigger>
										<div className="flex items-center gap-2">
											<span className="opacity-50 tracking-wide">Integration Side</span>
											<Info className="h-4 w-4 text-theme-accent" />
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>
											Who integrates it: client/buyer (agent/app) or server/seller (paid API/tool
											provider).
										</p>
									</TooltipContent>
								</Tooltip>
								<Badge variant="secondary">
									{project.integrationSide || '{{integrationSide}}'}
								</Badge>
							</div>

							<div className="flex w-full flex-col gap-3 px-5 py-8 border-b dark:border-white/10 border-zinc-300 md:border-b-0 sm:px-8 sm:py-12 md:px-20 md:py-16">
								<Tooltip>
									<TooltipTrigger>
										<div className="flex items-center gap-2">
											<span className="opacity-50 tracking-wide">Networks</span>
											<Info className="h-4 w-4 text-theme-accent" />
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>Blockchain network(s) supported.</p>
									</TooltipContent>
								</Tooltip>
								<div className="flex flex-wrap gap-2">
									{project.networks && project.networks.length > 0 ? (
										project.networks.map((network) => (
											<Badge key={network} variant="secondary">
												<span>{getNetworkConfig(network)?.label || 'Network'}</span>
											</Badge>
										))
									) : (
										<span className="text-lg">{'{{networks}}'}</span>
									)}
								</div>
							</div>

							<div className="flex flex-col gap-3 px-5 py-8 border-b dark:border-white/10 border-zinc-300 md:border-b-0 sm:px-8 sm:py-12 md:px-20 md:py-16">
								<Tooltip>
									<TooltipTrigger>
										<div className="flex items-center gap-2">
											<span className="opacity-50 tracking-wide">Assets</span>
											<Info className="h-4 w-4 text-theme-accent" />
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>Token(s) supported</p>
									</TooltipContent>
								</Tooltip>
								{project.assets && project.assets.length > 0 && (
									<div className="flex flex-wrap gap-2 mt-2">
										{project.assets.map((asset) => (
											<Badge key={asset} variant="secondary">
												{asset}
											</Badge>
										))}
									</div>
								)}
							</div>
							<Separator className="absolute top-1/2 left-1/2 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden md:block" />
							<Separator
								orientation="vertical"
								className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden md:block"
							/>
						</div>
					</ContentSection>

					<ContentSection title="Developer Notes">
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
							<div className="flex flex-col gap-3">
								<Tooltip>
									<TooltipTrigger>
										<div className="flex items-center gap-2">
											<span className="opacity-50 tracking-wide">SDKs & Languages</span>
											<Info className="h-4 w-4 text-theme-accent" />
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>Primary implementation language(s) and runtime used by the project.</p>
									</TooltipContent>
								</Tooltip>
								<div className="flex flex-wrap gap-2">
									{project.developerSupport?.sdks && project.developerSupport.sdks.length > 0 ? (
										project.developerSupport.sdks.map((sdk) => (
											<Badge key={sdk} variant="secondary" className="capitalize">
												{sdk}
											</Badge>
										))
									) : (
										<span className="text-lg">{'{{sdks}}'}</span>
									)}
								</div>
							</div>
							<div className="flex flex-col gap-3">
								<Tooltip>
									<TooltipTrigger>
										<div className="flex items-center gap-2">
											<span className="opacity-50 tracking-wide">Integration Surface</span>
											<Info className="h-4 w-4 text-theme-accent" />
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>Integration surface(s) supported.</p>
									</TooltipContent>
								</Tooltip>

								<div className="flex flex-col gap-2">
									{project.developerSupport?.hasMiddleware && (
										<div className="flex items-center gap-2">
											<Check className="h-4 w-4 text-theme-accent" />
											<span>Middleware</span>
										</div>
									)}
									<div className="flex flex-wrap gap-2">
										{project.x402Integration?.supportedSides &&
										project.x402Integration.supportedSides.length > 0 ? (
											project.x402Integration.supportedSides.map((side) => (
												<Badge key={side} variant="secondary" className="capitalize">
													{side}
												</Badge>
											))
										) : (
											<span className="text-lg">{'{{integrationSurface}}'}</span>
										)}
									</div>
								</div>
							</div>
						</div>
						{project.developerSupport?.sampleRepositories &&
							project.developerSupport.sampleRepositories.length > 0 && (
								<div className="mt-8 flex flex-col gap-3">
									<span className=" opacity-50 tracking-wide">Example Repos</span>
									<div className="flex flex-wrap gap-3">
										{project.developerSupport.sampleRepositories.map((repo, i) => (
											<a
												key={i}
												href={repo}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-2 text-theme-accent hover:underline"
											>
												<GitBranch className="h-4 w-4" />
												{repo}
												<ExternalLink className="h-3 w-3" />
											</a>
										))}
									</div>
								</div>
							)}
					</ContentSection>

					{project.knownIssues && project.knownIssues.length > 0 && (
						<ContentSection title="Known Issues" icon={AlertTriangle}>
							<ul className="flex flex-col gap-3">
								{project.knownIssues.map((issue, i) => (
									<li key={i} className="flex items-start gap-3">
										<AlertTriangle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
										<span className="text-lg opacity-80">{issue}</span>
									</li>
								))}
							</ul>
						</ContentSection>
					)}
				</div>
			</div>

			<SectionCTA />
		</main>
	)
}

function ContentSection({
	title,
	subtitle,
	icon: Icon,
	children,
	className,
}: {
	title: string
	subtitle?: string
	icon?: React.ComponentType<{ className?: string }>
	children: React.ReactNode
	className?: string
}) {
	return (
		<div className={cn('flex flex-col border-b dark:border-white/10 border-zinc-300')}>
			<div className={cn('flex items-center gap-3 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16')}>
				{Icon && <Icon className="h-5 w-5 text-theme-accent" />}
				<h2 className="text-xl sm:text-2xl font-medium font-serif">{title}</h2>
				{subtitle && <span className=" opacity-50">({subtitle})</span>}
			</div>
			<div
				className={cn(
					'border-t dark:border-white/10 border-zinc-300 py-8 px-5 sm:py-10 sm:px-8 md:py-12 md:px-20 border-dashed',
					className,
				)}
			>
				{children}
			</div>
		</div>
	)
}

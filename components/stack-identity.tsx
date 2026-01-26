import { AlertCircle, Eye, FileText, KeyRound, ShieldCheck, Users } from 'lucide-react'
import { Separator } from './ui/separator'

const identityProblems = [
	{
		icon: KeyRound,
		title: 'Delegating authority safely',
		description: 'Scoped permissions that limit what agents can do on behalf of users',
	},
	{
		icon: ShieldCheck,
		title: 'Consent and revocation',
		description: 'Clear controls over who can spend, when, and how',
	},
	{
		icon: Users,
		title: 'Attestations and reputation',
		description: 'Signals that help counterparties assess trustworthiness',
	},
	{
		icon: Eye,
		title: 'Linking actions to accountable entities',
		description: 'Auditability that connects payments to responsible parties',
	},
]

const watchList = [
	'Permissioning models that are easy for non-crypto-native teams to adopt',
	'Interop across wallets/agents/services',
	'Standardized receipt/audit formats',
]

export const StackIdentity = () => {
	return (
		<div className="flex flex-col w-full text-theme-bg">
			<div className="flex flex-col">
				<div className="flex flex-col gap-4 sm:gap-6 px-5 py-10 sm:px-8 sm:py-16 md:px-20 md:py-20 border-b dark:border-white/10 border-zinc-300">
					<h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-serif tracking-lg">
						Identity & Permissions
					</h2>
					<p className="text-lg opacity-80 max-w-3xl">
						Agentic payment flows introduce new identity requirements: who is acting, on whose
						behalf, under what permissions, and with what audit trail.
					</p>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Common identity problems
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 relative border-t dark:border-white/10 border-zinc-300 border-dashed">
						{identityProblems.map((problem) => (
							<div
								key={problem.title}
								className="flex flex-col px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 gap-5"
							>
								<problem.icon className="size-8 text-theme-accent shrink-0" strokeWidth={1} />
								<div className="flex flex-col gap-3">
									<h4 className="text-lg dark:text-white text-black font-serif">{problem.title}</h4>
									<p className="text-lg opacity-80 leading-relaxed">
										{problem.description}
									</p>
								</div>
							</div>
						))}
						<Separator className="absolute top-1/2 left-1/2 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden md:block" />
						<Separator
							orientation="vertical"
							className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 dark:bg-white/10 bg-zinc-300 hidden md:block"
						/>
					</div>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Where ERC-8004 fits
					</h3>
					<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						<div className="flex items-start gap-4 p-4 sm:p-6 bg-theme-bg/1 dark:bg-white/5 border dark:border-white/10 border-zinc-300">
							<FileText className="size-5 text-theme-accent shrink-0 mt-0.5" strokeWidth={1} />
							<p className="text-base opacity-80">
								ERC-8004 (and adjacent identity standards) can be used to organize identity,
								attestations, and validation primitives that help coordinate agent permissions and
								accountability. This is one approach among several being explored in the ecosystem.
							</p>
						</div>
					</div>
				</div>

				<div className="flex flex-col">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						What to watch next
					</h3>
					<ul className="flex flex-col gap-3 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{watchList.map((item) => (
							<li key={item} className="flex items-start gap-4">
								<AlertCircle className="size-5 text-amber-400 shrink-0 mt-2" strokeWidth={1} />
								<span className="text-lg dark:text-white text-black">{item}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	)
}

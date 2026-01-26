import { AlertTriangle, Check, Info } from 'lucide-react'

const threats = [
	'Key custody and signing (hot keys, delegated keys, session keys)',
	'Replay or misuse of payment proofs',
	'Request tampering and endpoint spoofing',
	'Over-spend risk for autonomous agents',
	'Abuse patterns (spam, denial-of-wallet, repeated retries)',
]

const controls = [
	'Explicit spend limits and approval thresholds',
	'Allowlists/denylists for services and assets',
	'Nonce/idempotency strategy for safe retries',
	'Clear receipts/audit logs where feasible',
	'Alerting for unusual spend patterns',
	'Safe key management (rotation, scoped keys, separation of duties)',
]

export const StackSecurity = () => {
	return (
		<div className="flex flex-col w-full text-theme-bg">
			<div className="flex flex-col">
				<div className="flex flex-col gap-4 sm:gap-6 px-5 py-10 sm:px-8 sm:py-16 md:px-20 md:py-20 border-b dark:border-white/10 border-zinc-300">
					<h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-serif tracking-lg">Security</h2>
					<p className="text-lg opacity-80 max-w-3xl">
						This section outlines the x402 threat model and practical baseline controls.
					</p>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<div className="flex items-center gap-3 px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16">
						<h3 className="text-xl sm:text-2xl font-medium font-serif">Threat model summary</h3>
					</div>
					<ul className="flex flex-col gap-3 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{threats.map((threat) => (
							<li key={threat} className="flex items-start gap-4">
								<AlertTriangle className="size-5 text-amber-400 shrink-0 mt-2" strokeWidth={1} />
								<span className="text-lg dark:text-white text-black">{threat}</span>
							</li>
						))}
					</ul>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Baseline controls checklist
					</h3>
					<ul className="flex flex-col gap-3 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{controls.map((control) => (
							<li key={control} className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-lg dark:text-white text-black">{control}</span>
							</li>
						))}
					</ul>
				</div>

				<div className="flex flex-col">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Incidents
					</h3>
					<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						<div className="flex items-start gap-4 p-4 sm:p-6 bg-theme-bg/1 dark:bg-white/5 border dark:border-white/10 border-zinc-300">
							<Info className="size-5 text-theme-accent shrink-0 mt-0.5" strokeWidth={1} />
							<div className="flex flex-col gap-2">
								<span className="text-base dark:text-white text-black">
									No publicly documented incidents for this release.
								</span>
								<span className="text-base opacity-60">
									If you have a confirmed incident or advisory relevant to x402 deployments, submit
									a link and we will verify and add it.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

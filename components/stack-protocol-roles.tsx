import { Check } from 'lucide-react'
import dynamic from 'next/dynamic'
import stackRolesJson from '@/data/content/stack-roles.json'

const PaymentHandshakeDiagram = dynamic(
	() => import('@/components/payment-handshake-diagram').then((m) => m.PaymentHandshakeDiagram),
	{ ssr: false, loading: () => <div className="w-full min-h-[300px]" /> },
)
import { getIcon } from '@/lib/icon-map'
import type { IconName, StackRolesData } from '@/types'

const stackRolesData = stackRolesJson as StackRolesData

const roles = stackRolesData.roles.map((role) => ({
	...role,
	icon: getIcon(role.icon as IconName),
}))

const checklist = stackRolesData.checklist

export const StackProtocolRoles = () => {
	return (
		<div className="flex flex-col w-full text-theme-bg">
			<div className="flex flex-col">
				<div className="flex flex-col gap-4 sm:gap-6 px-5 py-10 sm:px-8 sm:py-16 md:px-20 md:py-20 border-b dark:border-white/10 border-zinc-300">
					<h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-serif tracking-lg">
						Protocol & Roles
					</h2>
					<p className="text-lg opacity-80 max-w-3xl">
						At a high level, x402 introduces a payment handshake into standard HTTP flows. A service
						can require payment for access, and a client can respond by paying and retrying the
						request.
					</p>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Payment handshake
					</h3>
					<div className="border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed overflow-x-auto">
						<PaymentHandshakeDiagram />
					</div>
				</div>

				<div className="flex flex-col border-b dark:border-white/10 border-zinc-300">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Key roles
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 md:gap-20 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{roles.map((role) => (
							<div key={role.title} className="flex flex-col gap-5">
								<role.icon className="size-8 text-theme-accent shrink-0" strokeWidth={1} />
								<div className="flex flex-col gap-3">
									<h4 className="text-lg dark:text-white text-black font-serif">{role.title}</h4>
									<p className="text-lg opacity-80 leading-relaxed">
										{role.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="flex flex-col">
					<h3 className="text-xl sm:text-2xl font-medium px-5 py-8 sm:px-8 sm:py-12 md:px-20 md:py-16 font-serif">
						Production checklist
					</h3>
					<ul className="flex flex-col gap-3 border-t dark:border-white/10 border-zinc-300 py-10 px-5 sm:py-16 sm:px-8 md:py-20 md:px-20 border-dashed">
						{checklist.map((item) => (
							<li key={item} className="flex items-start gap-4">
								<Check className="size-5 text-theme-accent shrink-0 mt-2" strokeWidth={1} />
								<span className="text-lg dark:text-white text-black">{item}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	)
}

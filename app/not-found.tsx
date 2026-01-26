import { Home } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
	return (
		<main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
			<h1 className="mb-2 text-6xl font-bold text-zinc-200">404</h1>
			<h2 className="mb-4 text-2xl font-semibold text-zinc-900">Page Not Found</h2>
			<p className="mb-5 text-zinc-500">
				The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
			</p>
			<Button asChild>
				<Link href="/">
					<Home className="h-4 w-4" />
					Back to Directory
				</Link>
			</Button>
		</main>
	)
}

'use client'

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	return (
		<main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
			<h2 className="mb-4 text-2xl font-serif">Something went wrong</h2>
			<p className="mb-8 text-base opacity-60">An unexpected error occurred.</p>
			<button
				type="button"
				onClick={reset}
				className="border px-6 py-2 text-sm transition-colors hover:bg-black/5 dark:hover:bg-white/5"
			>
				Try again
			</button>
		</main>
	)
}

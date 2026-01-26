import type { Metadata } from 'next'
import { Geist, Geist_Mono, Merriweather } from 'next/font/google'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const merriweather = Merriweather({
	subsets: ['latin'],
	weight: ['300', '400', '700', '900'],
	variable: '--font-merriweather',
})

export const metadata: Metadata = {
	title: 'x402 Guild - Discover x402 landscape',
	description: 'Discover projects, tools, and services building with x402 internet-native payments',
	keywords: ['x402', 'payments', 'crypto', 'USDC', 'micropayments', 'AI agents', 'Web3'],
	authors: [{ name: 'x402 Foundation' }],
	openGraph: {
		title: 'x402 Guild - Discover x402 landscape',
		description: 'Discover projects building with x402 internet-native payments',
		url: 'https://directory.x402.org',
		siteName: 'x402 Directory',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'x402 Guild - Discover x402 landscape',
		description: 'Discover projects building with x402 internet-native payments',
	},
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={`${geistSans.variable} ${geistMono.variable} ${merriweather.variable} leading-relaxed`}
		>
			<head>
				<meta name="theme-color" content="#ffffff" />
			</head>
			<body className="min-h-screen antialiased">
				<ThemeProvider>
					<NuqsAdapter>
						<Header />
						{children}
						<Footer />
					</NuqsAdapter>
				</ThemeProvider>
			</body>
		</html>
	)
}

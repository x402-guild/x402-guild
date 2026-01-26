'use server'

/**
 * Fetches the favicon URL from a website by parsing the HTML for rel="icon" links
 */
export async function getFaviconUrl(websiteUrl: string | undefined): Promise<string | null> {
	if (!websiteUrl) return null

	try {
		let url: URL
		try {
			url = new URL(websiteUrl)
		} catch {
			return null
		}

		if (url.hostname === 'github.com' || url.hostname === 'www.github.com') {
			return 'https://github.com/favicon.ico'
		}

		const response = await fetch(url.toString(), {
			headers: {
				'User-Agent': 'Mozilla/5.0 (compatible; FaviconBot/1.0)',
			},
			next: { revalidate: 86400 }, // Cache for 24 hours
		})

		if (!response.ok) {
			return `${url.origin}/favicon.ico`
		}

		const html = await response.text()

		const iconPatterns = [
			/<link[^>]+rel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]+href=["']([^"']+)["']/i,
			/<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:icon|shortcut icon|apple-touch-icon)["']/i,
		]

		for (const pattern of iconPatterns) {
			const match = html.match(pattern)
			if (match?.[1]) {
				let faviconUrl = match[1]

				if (faviconUrl.startsWith('/')) {
					faviconUrl = `${url.origin}${faviconUrl}`
				} else if (!faviconUrl.startsWith('http')) {
					faviconUrl = new URL(faviconUrl, url.origin).toString()
				}

				return faviconUrl
			}
		}

		return `${url.origin}/favicon.ico`
	} catch {
		try {
			const url = new URL(websiteUrl)
			return `${url.origin}/favicon.ico`
		} catch {
			return null
		}
	}
}

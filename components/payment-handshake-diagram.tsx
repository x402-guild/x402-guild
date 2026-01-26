'use client'

import mermaid from 'mermaid'
import { useTheme } from 'next-themes'
import { useEffect, useId, useRef, useState } from 'react'

const diagram = `sequenceDiagram
    participant Client as Client (Buyer)
    participant Service as Service (Seller)
    participant Facilitator as Facilitator (Verifier/Settler)

    Client->>Service: 1. Request paid resource
    Service-->>Client: 2. 402 Payment Required
    Note over Client: Create & sign payment
    Client->>Service: 3. Retry with payment header
    Service->>Facilitator: Verify payment
    Facilitator->>Facilitator: Validate & settle
    Facilitator-->>Service: Payment confirmed
    Service-->>Client: 4. Return resource + receipt`

export function PaymentHandshakeDiagram() {
	const id = useId()
	const containerRef = useRef<HTMLDivElement>(null)
	const [svgContent, setSvgContent] = useState<string>('')
	const renderIdRef = useRef(0)
	const { theme } = useTheme()

	useEffect(() => {
		// Set colors: white for dark mode, black for light mode
		const isDarkMode = theme === 'dark'
		const textColor = isDarkMode ? '#ffffff' : '#000000'
		const borderColor = isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'
		const secondaryColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
		const tertiaryColor = isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
		const secondaryTextColor = isDarkMode ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)'
		const tertiaryTextColor = isDarkMode ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)'
		const actorLineColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'

		mermaid.initialize({
			startOnLoad: false,
			theme: 'base',
			themeVariables: {
				primaryColor: textColor,
				primaryTextColor: textColor,
				primaryBorderColor: borderColor,
				lineColor: textColor,
				secondaryColor: secondaryColor,
				tertiaryColor: tertiaryColor,
				background: 'transparent',
				mainBkgColor: 'transparent',
				secondaryBkgColor: 'transparent',
				tertiaryBkgColor: 'transparent',
				textColor: textColor,
				secondaryTextColor: secondaryTextColor,
				tertiaryTextColor: tertiaryTextColor,
				noteBkgColor: tertiaryColor,
				noteTextColor: secondaryTextColor,
				noteBorderColor: borderColor,
				actorBorder: borderColor,
				actorBkg: 'transparent',
				actorTextColor: textColor,
				actorLineColor: actorLineColor,
				signalColor: textColor,
				signalTextColor: textColor,
				labelBoxBkgColor: 'transparent',
				labelBoxBorderColor: borderColor,
				labelTextColor: textColor,
				loopTextColor: textColor,
				activationBorderColor: borderColor,
				activationBkgColor: tertiaryColor,
				sequenceNumberColor: textColor,
			},
			securityLevel: 'loose',
		})

		const renderDiagram = async () => {
			renderIdRef.current += 1
			const currentRenderId = renderIdRef.current
			const elementId = `mermaid-${id.replace(/:/g, '-')}-${currentRenderId}`
			// SVG is generated from hardcoded diagram string above, not user input
			const { svg } = await mermaid.render(elementId, diagram)
			setSvgContent(svg)
		}

		renderDiagram()
	}, [id, theme])

	if (!svgContent) {
		return <div className="w-full overflow-x-auto h-auto min-h-[300px]" />
	}

	return (
		<div
			ref={containerRef}
			className="w-full overflow-x-auto h-auto [&_svg]:max-w-full"
			dangerouslySetInnerHTML={{ __html: svgContent }}
		/>
	)
}

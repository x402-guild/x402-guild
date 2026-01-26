'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import type * as React from 'react'

import { cn } from '@/lib/utils'

const Tabs = TabsPrimitive.Root

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
	return (
		<TabsPrimitive.List
			className={cn('inline-flex items-center gap-1 w-full', className)}
			{...props}
		/>
	)
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
	return (
		<TabsPrimitive.Trigger
			className={cn(
				'inline-flex items-center justify-center whitespace-nowrap px-4 py-3 text-base font-medium transition-all',
				'text-theme-bg/60 hover:text-theme-bg/80',
				'border-b-2 border-transparent -mb-px',
				'data-[state=active]:border-theme-accent data-[state=active]:text-theme-bg',
				'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/50',
				'disabled:pointer-events-none disabled:opacity-50',
				className,
			)}
			{...props}
		/>
	)
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
	return (
		<TabsPrimitive.Content
			className={cn(
				'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/50',
				className,
			)}
			{...props}
		/>
	)
}

export { Tabs, TabsList, TabsTrigger, TabsContent }

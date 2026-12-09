import { createElement, type ComponentProps } from "react"
import { createNavigation } from "next-intl/navigation"
import { routing } from "./routing"

const navigation = createNavigation(routing)

export const { redirect, usePathname, useRouter, getPathname, permanentRedirect } = navigation

/**
 * Locale-aware Link with prefetching OFF by default. Pages here are ISR (static), and Next.js
 * prefetches the *full* static route for every link that scrolls into view: a search page with ~30
 * links made ~30 background requests per visitor, each an ISR read (and a render + ISR write when
 * that page wasn't cached yet). That was the main source of the Vercel usage. Pass prefetch
 * explicitly where it is really wanted.
 */
export function Link({ prefetch = false, ...props }: ComponentProps<typeof navigation.Link>) {
  return createElement(navigation.Link, { prefetch, ...props })
}

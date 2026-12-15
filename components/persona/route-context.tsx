'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { EnquiryRoute } from '@/components/modules/enquiry-form'
import { cn } from '@/lib/utils'

type RouteState = {
  routes: EnquiryRoute[]
  route: string | null
  setRoute: (id: string | null) => void
  current: EnquiryRoute | undefined
}

const Ctx = createContext<RouteState | null>(null)

/**
 * One routing answer per page. The chips under the hero set it; every form
 * on the page reads it, pre-fills from it and writes back to it. Nothing
 * selected means the page shows its defaults.
 */
export function RouteProvider({ routes, children }: { routes: EnquiryRoute[]; children: ReactNode }) {
  const [route, setRoute] = useState<string | null>(null)
  const current = routes.find((r) => r.id === route)
  return <Ctx.Provider value={{ routes, route, setRoute, current }}>{children}</Ctx.Provider>
}

export function useRoute() {
  return useContext(Ctx)
}

/** The row of chips directly under the hero. Click the active chip to clear it. */
export function RoutingChips({ tone = 'default' }: { tone?: 'default' | 'muted' }) {
  const ctx = useRoute()
  if (!ctx) return null
  return (
    <div className={cn('hairline-t border-border', tone === 'muted' ? 'bg-muted' : 'bg-background')}>
      <div className="mx-auto flex max-w-[960px] flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-5">
        <p id="routing-chips-label" className="shrink-0 text-sm font-medium">
          Which sounds most like you?
        </p>
        <div role="group" aria-labelledby="routing-chips-label" className="flex flex-wrap gap-2">
          {ctx.routes.map((r) => {
            const active = r.id === ctx.route
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={active}
                onClick={() => ctx.setRoute(active ? null : r.id)}
                className={cn(
                  'inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors',
                  active ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card text-foreground hover:border-foreground',
                )}
              >
                {r.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

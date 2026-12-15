'use client'

import { CalendarCheck, Download, MailCheck } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useRoute } from '@/components/persona/route-context'
import { localSlotDays } from '@/lib/personas/slots'
import { cn } from '@/lib/utils'
import { BookingSlots } from './booking-slots'
import { RoutingQuestion, type RouteOption } from './routing-question'
import { Button, Field, ResultCard } from './ui'

export type EnquiryRoute = RouteOption & {
  confirmation: string
  next: string[]
  /** Hero sub-line when this route is selected in the chips. */
  heroSub?: string
  /** The advisor's one-line intro when this route is selected. */
  advisorIntro?: string
  /** Confirmation after holding a place, when this route is selected. */
  holdConfirmation?: string
}

/**
 * One form per page, with a routing question that changes the confirmation
 * message and previews the first messages the person will receive.
 */
export function EnquiryForm({
  title,
  intro,
  routes,
  cta,
  emailOnly,
  id,
  slots,
  afterDone,
  bare,
}: {
  title: string
  intro: string
  routes: EnquiryRoute[]
  cta: string
  emailOnly?: boolean
  id?: string
  /** Offer "Pick a time" alongside the contact request. */
  slots?: { what: string; withWho: string }
  /** Shown under the confirmation, e.g. a close action when inside an overlay. */
  afterDone?: ReactNode
  /** Drop the card border and padding when rendered inside an overlay. */
  bare?: boolean
}) {
  const ctx = useRoute()
  const [localRoute, setLocalRoute] = useState(routes[0].id)
  const route = ctx?.route ?? localRoute
  const setRoute = (id: string) => {
    setLocalRoute(id)
    ctx?.setRoute(id)
  }
  const [done, setDone] = useState(false)
  const [mode, setMode] = useState<'contact' | 'time'>('contact')
  const [slotDays] = useState(() => (slots ? localSlotDays() : null))
  const r = routes.find((x) => x.id === route) ?? routes[0]
  const shownIntro = slots ? (r.advisorIntro ?? intro) : intro

  return (
    <div id={id} className={cn('flex scroll-mt-20 flex-col gap-5', !bare && 'rounded-xl border border-border bg-card p-5 sm:p-6')}>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-2xl leading-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{shownIntro}</p>
      </div>
      {done ? (
        <ResultCard tone="yes">
          <div className="flex items-start gap-3">
            <MailCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div className="flex flex-col gap-3 text-sm">
              <p className="text-pretty">{r.confirmation}</p>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-medium uppercase tracking-wide opacity-80">What happens next</p>
                <ol className="flex flex-col gap-1">
                  {r.next.map((n, i) => (
                    <li key={n} className="flex gap-2">
                      <span className="tabular-nums opacity-70">{i + 1}.</span>
                      {n}
                    </li>
                  ))}
                </ol>
              </div>
              {afterDone}
            </div>
          </div>
        </ResultCard>
      ) : (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault()
            setDone(true)
          }}
        >
          {routes.length > 1 && <RoutingQuestion question="Which sounds most like you?" options={routes} value={route} onChange={setRoute} compact />}
          {slots && slotDays && (
            <div role="tablist" aria-label="Request contact or pick a time" className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
              {(
                [
                  ['contact', 'Request contact'],
                  ['time', 'Pick a time'],
                ] as const
              ).map(([id, label]) => (
                <button key={id} role="tab" type="button" aria-selected={mode === id} onClick={() => setMode(id)} className={cn('min-h-11 rounded-md text-sm font-medium', mode === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}>
                  {label}
                </button>
              ))}
            </div>
          )}
          {slots && slotDays && mode === 'time' ? (
            <div className="flex flex-col gap-2">
              <BookingSlots days={slotDays.days} what={slots.what} withWho={slots.withWho} confirmLine={r.confirmation} compact />
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarCheck className="size-3.5" aria-hidden /> Times shown in your local time ({slotDays.zone}). Prototype only.
              </p>
            </div>
          ) : (
          <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Your name" name="name" required autoComplete="name" />
            <Field label="Email" name="email" type="email" required autoComplete="email" />
            {!emailOnly && <Field label="Mobile (optional)" name="tel" type="tel" autoComplete="tel" />}
          </div>
          <Button type="submit" size="lg" className="self-start">
            {emailOnly && <Download className="size-4" aria-hidden />} {cta}
          </Button>
          </>
          )}
        </form>
      )}
    </div>
  )
}

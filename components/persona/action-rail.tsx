'use client'

import { CalendarDays, MessageSquare, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BookingSlots } from '@/components/modules/booking-slots'
import { ChatNow, type CannedAnswer } from '@/components/modules/chat-now'
import { localSlotDays } from '@/lib/personas/slots'
import { cn } from '@/lib/utils'

export type RailAction = { label: string; href: string }
export type TalkConfig = { phone: string; person: string; canned: CannedAnswer[]; what: string }

function useHeroScrolledOut() {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('section[aria-labelledby="hero-title"]')
    if (!hero) return
    const io = new IntersectionObserver(([e]) => setOut(!e.isIntersecting), { threshold: 0 })
    io.observe(hero)
    return () => io.disconnect()
  }, [])
  return out
}

type Mode = 'book' | 'chat' | null

/** The "Rather talk first?" trio: book a call, call, chat. Shared by the rail and the mobile sheet. */
function TalkTrio({ talk, mode, setMode, compact }: { talk: TalkConfig; mode: Mode; setMode: (m: Mode) => void; compact?: boolean }) {
  const btn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-input bg-card px-3 text-sm font-medium hover:border-foreground'
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Rather talk first?</p>
      <div className={cn('grid gap-2', compact ? 'grid-cols-3' : 'grid-cols-1')}>
        <button type="button" onClick={() => setMode(mode === 'book' ? null : 'book')} aria-expanded={mode === 'book'} className={cn(btn, mode === 'book' && 'border-primary')}>
          <CalendarDays className="size-4 text-primary" aria-hidden /> Book a call
        </button>
        <a href={`tel:${talk.phone.replace(/\s/g, '')}`} className={btn}>
          <Phone className="size-4 text-primary" aria-hidden /> Call {talk.phone}
        </a>
        <button type="button" onClick={() => setMode(mode === 'chat' ? null : 'chat')} aria-expanded={mode === 'chat'} className={cn(btn, mode === 'chat' && 'border-primary')}>
          <MessageSquare className="size-4 text-primary" aria-hidden /> Chat
        </button>
      </div>
    </div>
  )
}

function TalkBody({ talk, mode }: { talk: TalkConfig; mode: Mode }) {
  const [slots] = useState(() => localSlotDays())
  if (mode === 'book') {
    return (
      <div className="flex flex-col gap-2">
        <BookingSlots days={slots.days} what={talk.what} withWho={talk.person} compact />
        <p className="text-xs text-muted-foreground">Times shown in your local time ({slots.zone}).</p>
      </div>
    )
  }
  if (mode === 'chat') return <ChatNow canned={talk.canned} person={talk.person} />
  return null
}

/**
 * Desktop: a right-hand rail that sticks once the hero has scrolled out,
 * holding the primary and secondary actions and the talk trio. Shown only on
 * very wide screens so it never covers the 960px content column.
 */
export function ActionRail({ primary, secondary, talk }: { primary: RailAction; secondary?: RailAction; talk: TalkConfig }) {
  const out = useHeroScrolledOut()
  const [mode, setMode] = useState<Mode>(null)
  return (
    <aside
      aria-label="Actions"
      className={cn(
        'fixed right-6 top-24 z-20 hidden w-64 flex-col gap-4 rounded-xl border border-border bg-background p-4 shadow-sm transition-all duration-300 2xl:flex',
        out ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0',
      )}
    >
      <a href={primary.href} className="inline-flex min-h-12 items-center justify-center rounded-md bg-coral px-4 text-[15px] font-medium text-coral-foreground hover:bg-coral-hover">
        {primary.label}
      </a>
      {secondary && (
        <a href={secondary.href} className="inline-flex min-h-11 items-center justify-center rounded-md border border-input px-4 text-sm font-medium hover:border-foreground">
          {secondary.label}
        </a>
      )}
      <div className="border-t border-border pt-4">
        <TalkTrio talk={talk} mode={mode} setMode={setMode} />
      </div>
      {mode && (
        <div className="max-h-[50vh] overflow-y-auto border-t border-border pt-4">
          <TalkBody talk={talk} mode={mode} />
        </div>
      )}
    </aside>
  )
}

/** The "Talk" button for the header and the mobile bar, opening a sheet with the trio. */
export function TalkButton({ talk, className }: { talk: TalkConfig; className?: string }) {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<Mode>(null)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <MessageSquare className="size-4" aria-hidden /> Talk
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Rather talk first?" className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 sm:items-center">
          <div className="flex max-h-[85vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-2xl bg-background p-5 sm:rounded-2xl">
            <div className="flex items-center justify-between">
              <p className="text-base font-medium">Talk to {talk.person}</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="inline-flex size-10 items-center justify-center rounded-md hover:bg-muted">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <TalkTrio talk={talk} mode={mode} setMode={setMode} compact />
            <TalkBody talk={talk} mode={mode} />
          </div>
        </div>
      )}
    </>
  )
}

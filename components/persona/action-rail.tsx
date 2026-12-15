'use client'

import { ArrowRight, CalendarDays, MessageSquare, Phone, X, type LucideIcon } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { BookingSlots } from '@/components/modules/booking-slots'
import { ChatNow, type CannedAnswer } from '@/components/modules/chat-now'
import { localSlotDays } from '@/lib/personas/slots'
import { cn } from '@/lib/utils'

export type RailAction = { label: string; href: string; icon?: LucideIcon }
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

function useWide() {
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1536px)')
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}

type Mode = 'book' | 'chat' | null

function TalkBody({ talk, mode }: { talk: TalkConfig; mode: Mode }) {
  const [slots] = useState(() => localSlotDays())
  if (mode === 'book') {
    return (
      <div className="flex flex-col gap-2">
        <BookingSlots days={slots.days} what={talk.what} withWho={talk.person} compact />
        <p className="text-xs text-muted-foreground">Times shown in your local time ({slots.zone}). Prototype only.</p>
      </div>
    )
  }
  if (mode === 'chat') return <ChatNow canned={talk.canned} person={talk.person} />
  return null
}

const TRIO_BTN = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-input bg-card px-3 text-sm font-medium hover:border-foreground'

/** The "Rather talk first?" trio: book a call, call, chat. */
function TalkTrio({ talk, mode, setMode, compact }: { talk: TalkConfig; mode: Mode; setMode: (m: Mode) => void; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Rather talk first?</p>
      <div className={cn('grid gap-2', compact ? 'grid-cols-3' : 'grid-cols-1')}>
        <button type="button" onClick={() => setMode(mode === 'book' ? null : 'book')} aria-expanded={mode === 'book'} className={cn(TRIO_BTN, mode === 'book' && 'border-primary')}>
          <CalendarDays className="size-4 text-primary" aria-hidden /> Book a call
        </button>
        <a href={`tel:${talk.phone.replace(/\s/g, '')}`} className={TRIO_BTN}>
          <Phone className="size-4 text-primary" aria-hidden /> Call {talk.phone}
        </a>
        <button type="button" onClick={() => setMode(mode === 'chat' ? null : 'chat')} aria-expanded={mode === 'chat'} className={cn(TRIO_BTN, mode === 'chat' && 'border-primary')}>
          <MessageSquare className="size-4 text-primary" aria-hidden /> Chat
        </button>
      </div>
    </div>
  )
}

/** Centred dialog with the trio and the active body. Used by the compact rail, the header and the mobile bar. */
function TalkDialog({ talk, initial, onClose }: { talk: TalkConfig; initial: Mode; onClose: () => void }) {
  const [mode, setMode] = useState<Mode>(initial)
  return (
    <div role="dialog" aria-modal="true" aria-label="Rather talk first?" className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 sm:items-center">
      <div className="flex max-h-[85vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-2xl bg-background p-5 sm:rounded-2xl">
        <div className="flex items-center justify-between">
          <p className="text-base font-medium">Talk to {talk.person}</p>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex size-10 items-center justify-center rounded-md hover:bg-muted">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <TalkTrio talk={talk} mode={mode} setMode={setMode} compact />
        <TalkBody talk={talk} mode={mode} />
      </div>
    </div>
  )
}

function IconButton({ label, children, onClick, href, tone = 'plain' }: { label: string; children: ReactNode; onClick?: () => void; href?: string; tone?: 'primary' | 'plain' }) {
  const cls = cn(
    'group relative inline-flex size-12 items-center justify-center rounded-lg transition-colors',
    tone === 'primary' ? 'bg-coral text-coral-foreground hover:bg-coral-hover' : 'border border-input bg-card text-foreground hover:border-foreground',
  )
  const tip = (
    <span className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
      {label}
    </span>
  )
  if (href)
    return (
      <a href={href} aria-label={label} className={cls}>
        {children}
        {tip}
      </a>
    )
  return (
    <button type="button" onClick={onClick} aria-label={label} className={cls}>
      {children}
      {tip}
    </button>
  )
}

/**
 * Desktop rail, sticky once the hero has scrolled out. From 1280px wide it is a
 * compact column of icon buttons with tooltips so it never covers the content;
 * from 1536px it expands to the full rail with labels and an inline body.
 */
/**
 * When `actions` is given the rail shows exactly those (first one primary) and
 * no talk trio; used where the page's own actions already cover talking.
 */
export function ActionRail({ primary, secondary, talk, actions }: { primary: RailAction; secondary?: RailAction; talk: TalkConfig; actions?: RailAction[] }) {
  const out = useHeroScrolledOut()
  const wide = useWide()
  const [mode, setMode] = useState<Mode>(null)
  const [dialog, setDialog] = useState<Mode | 'open' | null>(null)
  const PrimaryIcon = primary.icon ?? ArrowRight
  const SecondaryIcon = secondary?.icon ?? MessageSquare

  const shown = cn('transition-all duration-300', out ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0')

  if (actions) {
    return wide ? (
      <aside aria-label="Actions" className={cn('fixed right-6 top-24 z-20 hidden w-64 flex-col gap-3 rounded-xl border border-border bg-background p-4 shadow-sm xl:flex', shown)}>
        {actions.map((a, i) => {
          const Icon = a.icon ?? ArrowRight
          return (
            <a
              key={a.label}
              href={a.href}
              className={cn(
                'inline-flex items-center justify-center gap-2 rounded-md px-4 font-medium',
                i === 0 ? 'min-h-12 bg-coral text-[15px] text-coral-foreground hover:bg-coral-hover' : 'min-h-11 border border-input text-sm hover:border-foreground',
              )}
            >
              <Icon className="size-4" aria-hidden /> {a.label}
            </a>
          )
        })}
      </aside>
    ) : (
      <aside aria-label="Actions" className={cn('fixed right-4 top-24 z-20 hidden flex-col gap-2 rounded-xl border border-border bg-background p-2 shadow-sm xl:flex', shown)}>
        {actions.map((a, i) => {
          const Icon = a.icon ?? ArrowRight
          return (
            <IconButton key={a.label} label={a.label} href={a.href} tone={i === 0 ? 'primary' : 'plain'}>
              <Icon className="size-5" aria-hidden />
            </IconButton>
          )
        })}
      </aside>
    )
  }

  return (
    <>
      {wide ? (
        <aside aria-label="Actions" className={cn('fixed right-6 top-24 z-20 hidden w-64 flex-col gap-4 rounded-xl border border-border bg-background p-4 shadow-sm xl:flex', shown)}>
          <a href={primary.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-coral px-4 text-[15px] font-medium text-coral-foreground hover:bg-coral-hover">
            <PrimaryIcon className="size-4" aria-hidden /> {primary.label}
          </a>
          {secondary && (
            <a href={secondary.href} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-input px-4 text-sm font-medium hover:border-foreground">
              <SecondaryIcon className="size-4" aria-hidden /> {secondary.label}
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
      ) : (
        <aside aria-label="Actions" className={cn('fixed right-4 top-24 z-20 hidden flex-col gap-2 rounded-xl border border-border bg-background p-2 shadow-sm xl:flex', shown)}>
          <IconButton label={primary.label} href={primary.href} tone="primary">
            <PrimaryIcon className="size-5" aria-hidden />
          </IconButton>
          {secondary && (
            <IconButton label={secondary.label} href={secondary.href}>
              <SecondaryIcon className="size-5" aria-hidden />
            </IconButton>
          )}
          <span aria-hidden className="mx-2 my-1 border-t border-border" />
          <IconButton label="Book a call" onClick={() => setDialog('book')}>
            <CalendarDays className="size-5 text-primary" aria-hidden />
          </IconButton>
          <IconButton label={`Call ${talk.phone}`} href={`tel:${talk.phone.replace(/\s/g, '')}`}>
            <Phone className="size-5 text-primary" aria-hidden />
          </IconButton>
          <IconButton label="Chat" onClick={() => setDialog('chat')}>
            <MessageSquare className="size-5 text-primary" aria-hidden />
          </IconButton>
        </aside>
      )}
      {dialog && <TalkDialog talk={talk} initial={dialog === 'open' ? null : dialog} onClose={() => setDialog(null)} />}
    </>
  )
}

/** The "Talk" button for the header and the mobile bar, opening the dialog. */
export function TalkButton({ talk, className }: { talk: TalkConfig; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <MessageSquare className="size-4" aria-hidden /> Talk
      </button>
      {open && <TalkDialog talk={talk} initial={null} onClose={() => setOpen(false)} />}
    </>
  )
}

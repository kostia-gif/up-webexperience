'use client'

import { X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'

/**
 * Turns every in-page link to `href` into an overlay instead of a scroll.
 * The target section stays on the page (crawlable, reachable by scrolling);
 * clicks from the hero, header, rail and sticky bar open the dialog in place
 * so the person keeps their reading position. Escape and the backdrop close it.
 */
export function LinkOverlay({ href, title, children }: { href: string; title: string; children: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
      const a = (e.target as HTMLElement).closest('a')
      if (!a || a.getAttribute('href') !== href) return
      e.preventDefault()
      setOpen(true)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [href])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null
  const close = () => setOpen(false)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 p-0 sm:items-center sm:p-6" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-xl flex-col gap-4 overflow-y-auto rounded-t-2xl bg-background p-5 shadow-lg sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-wide text-primary">{title}</p>
          <button type="button" onClick={close} aria-label="Close" className="inline-flex size-10 shrink-0 items-center justify-center rounded-md hover:bg-muted">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {children(close)}
      </div>
    </div>
  )
}

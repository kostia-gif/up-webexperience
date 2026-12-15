import { ArrowLeft, ArrowRight, Check, Clock, FileText } from 'lucide-react'
import { Placeholder } from '@/components/modules/ui'
import { BRAND_FONTS } from '@/lib/personas/fonts'
import { BRANDS, type BrandKey } from '@/lib/personas/registry'
import { cn } from '@/lib/utils'
import { BrandLogo } from './shell'

export type ApplyConfig = {
  brand: BrandKey
  course: string
  courseHref: string
  verb: 'Enrol' | 'Apply'
  intakes: string[]
  steps: { title: string; detail: string }[]
  need: string[]
  minutes: number
  advisor: { name: string; href: string }
}

/**
 * The page the Enrol or Apply actions lead to in the prototype: a plain
 * "start your application" screen. Content is a placeholder until UP confirms
 * the real enrolment flow; nothing is submitted.
 */
export function ApplyStart({ c }: { c: ApplyConfig }) {
  const b = BRANDS[c.brand]
  return (
    <div data-brand={c.brand} className={cn('min-h-screen bg-background text-foreground', BRAND_FONTS[c.brand])}>
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href={b.href} aria-label={`${b.name} home`} className="shrink-0">
            <BrandLogo brand={c.brand} />
          </a>
          <a href={c.courseHref} className="inline-flex min-h-10 items-center gap-1.5 text-sm hover:underline underline-offset-4">
            <ArrowLeft className="size-4" aria-hidden /> Back to the course
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-10 px-5 py-10 sm:px-8 md:py-14">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            {c.verb === 'Enrol' ? 'Enrolment' : 'Application'} · {c.course}
          </p>
          <h1 className="font-display text-4xl font-bold uppercase leading-none tracking-tight text-balance md:text-5xl">Start your {c.verb === 'Enrol' ? 'enrolment' : 'application'}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            About {c.minutes} minutes. You can save and come back. Nothing is final until you confirm at the end.
          </p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Placeholder>Content to be confirmed</Placeholder> The real {c.verb.toLowerCase()}ment flow and its wording are to be supplied by UP.
          </p>
        </div>

        <ol className="flex flex-col gap-3">
          {c.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-xl border border-border bg-card p-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">{i + 1}</span>
              <div className="flex flex-col gap-1">
                <p className="font-medium leading-snug">{s.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid gap-6 rounded-xl bg-muted p-5 sm:grid-cols-2 sm:p-6">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2 text-sm font-medium">
              <FileText className="size-4 text-primary" aria-hidden /> Have these ready
            </p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {c.need.map((n) => (
                <li key={n} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span className="text-pretty">{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2 text-sm font-medium">
              <Clock className="size-4 text-primary" aria-hidden /> Intakes
            </p>
            <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
              {c.intakes.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href="#" aria-disabled className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-coral px-6 text-[15px] font-medium text-coral-foreground hover:bg-coral-hover">
            Begin <ArrowRight className="size-4" aria-hidden />
          </a>
          <a href={c.advisor.href} className="inline-flex min-h-12 items-center justify-center rounded-md border border-input px-5 text-[15px] font-medium hover:border-foreground">
            Talk to {c.advisor.name} first
          </a>
          <p className="text-xs text-muted-foreground sm:ml-auto">Prototype: the form itself is not built.</p>
        </div>
      </main>
    </div>
  )
}

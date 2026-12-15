'use client'

import { ClipboardList, Download, MessageCircle, Star } from 'lucide-react'
import { InPageNav } from '@/components/course/above-fold'
import { CourseBreakdown, FormalDetails, FormalHeading } from '@/components/modules/compliance'
import { EarningPotential } from '@/components/modules/earning-potential'
import { EnquiryForm } from '@/components/modules/enquiry-form'
import { FeesSimple } from '@/components/modules/fees-simple'
import { CourseOutcomes } from '@/components/modules/framing'
import { InstantCheck } from '@/components/modules/instant-check'
import { Callout, DateList, WhatItsLike, WhatYouDo } from '@/components/modules/real-terms'
import { StoriesMatched } from '@/components/modules/stories-matched'
import { CompareTable } from '@/components/modules/compare-table'
import { SpecialistPanel } from '@/components/modules/specialist-panel'
import { Expander, Placeholder, Section } from '@/components/modules/ui'
import {
  AIPC_COURSE,
  aipcChat,
  aipcCompare,
  aipcCompareNote,
  aipcCreditQuestions,
  aipcEarnings,
  aipcGuideRoutes,
  aipcQuestions,
  aipcReviews,
  aipcStories,
  aipcStoryFilters,
  resolveCredit,
} from '@/lib/personas/data/aipc'
import { aipcBreakdown, aipcFormal, aipcLinks } from '@/lib/personas/data/compliance'
import { aipcOutcomes } from '@/lib/personas/data/framing'
import { aipcLike, aipcPhases } from '@/lib/personas/data/real-terms'
import { BRANDS, PERSONAS } from '@/lib/personas/registry'
import { LightButton, LightHero } from './billboard'
import { LinkOverlay } from './link-overlay'
import { RouteProvider } from './route-context'
import { PersonaShell } from './shell'

const NAV: [string, string][] = [
  ['#outcomes-card', 'What will I do?'],
  ['#earn', 'Jobs and pay'],
  ['#like', 'How it works'],
  ['#journey', '18 months'],
  ['#talk', 'Talk to us'],
  ['#fees', 'Cost'],
  ['#stories', 'Graduates'],
  ['#compare', 'Compare'],
  ['#credit', 'Credit'],
  ['#structure', 'Subjects'],
  ['#formal', 'The formal bit'],
]

const DEFAULT_SUB = 'An ACA-accredited master\u2019s degree, studied online and taught by practising counsellors. A bachelor degree in any field meets the entry requirement.'

export function AipcCounsellingPage() {
  return (
    <RouteProvider routes={aipcGuideRoutes}>
      <Body />
    </RouteProvider>
  )
}

function Body() {
  return (
    <PersonaShell
      brand="aipc"
      applyHref="/aipc/apply"
      reviewer={{
        forWho: `${PERSONAS.sarah.name} (lead) and ${PERSONAS.dan.name} (second), on one page. ${PERSONAS.sarah.oneLine}`,
        testing: 'Whether a short, plainly written course page with a course specialist as the main action leads to more conversations than an apply-first page. The routing question inside each form switches the specialist intro and confirmation.',
        note: 'The course guide opens as an overlay from the hero, header and rail, and also sits as a section at the bottom. Copy written in a plain Australian register: no sales phrasing, outcomes stated as capabilities. Graduate stories, reviews and the university comparison are placeholders. Staff are described by role, not named. Figures use the 2027 structure.',
      }}
      mainAction={{ label: 'Talk to a course specialist', href: '#talk', icon: MessageCircle }}
      secondaryAction={{ label: 'Download the course guide', href: '#guide', icon: Download }}
      talk={{ phone: BRANDS.aipc.phone, person: 'a course specialist', canned: aipcChat, what: 'a 20-minute conversation' }}
      talkInHeader={false}
      railActions={[
        { label: 'Talk', href: '#talk', icon: MessageCircle },
        { label: 'Download', href: '#guide', icon: Download },
        { label: 'Apply', href: '/aipc/apply', icon: ClipboardList },
      ]}
    >
      <LinkOverlay href="#guide" title="Course guide">
        {(close) => (
          <EnquiryForm
            bare
            title="Full course details to help you decide"
            intro="Subjects, placement, fees, credit and pathways, as a PDF. We only need an email address."
            routes={aipcGuideRoutes}
            cta="Email me the guide"
            emailOnly
            afterDone={
              <button type="button" onClick={close} className="self-start text-sm font-medium underline underline-offset-4 hover:no-underline">
                Back to what you were reading
              </button>
            }
          />
        )}
      </LinkOverlay>
      <main className="pb-24 sm:pb-0">
        <LightHero
          eyebrow="Counselling · Postgraduate · AQF Level 9"
          title={
            <>
              Be ready to help others, <span className="text-coral">as a career</span>.
            </>
          }
          courseName="Master of Counselling"
          sub={
            <>
              {DEFAULT_SUB} Next intake starts <span className="font-medium text-foreground">{AIPC_COURSE.intakes[0]}</span>.
            </>
          }
          image="/images/aipc/hero-home-study.png"
          imageAlt="A woman studying at home at a sunlit table with her laptop and notes"
          pills={['ACA accredited', 'Registered HE provider', 'FEE-HELP approved']}
          actions={
            <>
              <LightButton href="#talk" variant="coral">
                <MessageCircle className="size-5" aria-hidden /> Talk to a course specialist
              </LightButton>
              <LightButton href="#guide">
                <Download className="size-5" aria-hidden /> Course guide (PDF)
              </LightButton>
            </>
          }
          note={
            <>
              A bachelor degree in any field meets the entry requirement.{' '}
              <a href="#credit" className="font-medium text-foreground underline underline-offset-4 hover:no-underline">
                Prior study or experience may count towards the degree
              </a>
            </>
          }
        />
        <InPageNav items={NAV} />

        <CourseOutcomes headline="What will I be able to do?" image="/images/aipc/placement.png" imageAlt="A counselling student in a supervised placement session" outcomes={aipcOutcomes} />

        <Section id="earn" eyebrow="Career outcomes" title="What jobs and pay can I expect?" tone="muted">
          <EarningPotential e={aipcEarnings} />
        </Section>

        <Section id="like" eyebrow="The course" title="How does the course work?">
          <WhatItsLike {...aipcLike} />
        </Section>

        <Section id="journey" eyebrow="Course overview" title="What will my 18 months look like?">
          <WhatYouDo phases={aipcPhases} />
        </Section>

        <Section id="tutors" eyebrow="Your teaching staff" title="Who will teach me?" dense>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { h: 'Practising counsellors', b: 'Every subject is taught by a registered counsellor with a current caseload, so examples come from this year\u2019s practice, not a textbook.' },
              { h: 'Supervised placement', b: 'Your 200 placement hours are supervised by an accredited clinical supervisor, with at least 40 hours of direct client contact.' },
              { h: 'Small live tutorials', b: 'One live online tutorial a week in groups of about fifteen, recorded if you miss it.' },
            ].map((x) => (
              <div key={x.h} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
                <h3 className="text-lg font-medium leading-snug">{x.h}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{x.b}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="talk" eyebrow="Talk to us" title="Can I talk to someone first?" intro="A 20-minute conversation with a practising counsellor about the course, how it fits your situation, and any credit for prior study. Request a call back, or pick a time.">
          <Callout eyebrow="Request a call back, or pick a time">
            <SpecialistPanel
              specialists={[
                { name: 'Practising counsellors', years: '9 to 30 years in practice', expertise: 'Community mental health, youth and family, relationships' },
                { name: 'Credit assessors', years: 'Admissions team', expertise: 'Recognition of prior learning and credit transfer' },
              ]}
              routes={aipcGuideRoutes}
              intro="Our course specialists are practising counsellors. Whoever is free at your time will call."
              what="a 20-minute conversation with a course specialist"
            />
          </Callout>
        </Section>

        <Section id="fees" eyebrow="Fees" title="What does it cost and how do I pay?" tone="muted">
          <FeesSimple
            total={AIPC_COURSE.standard.tuition}
            totalNote="Master of Counselling, 10 subjects at $3,465 each, billed per subject. The 24-month Advanced is $47,250. Allow about $2,500 across the course for workshop travel, placement checks and books."
            currency="AUD"
            plans={[
              { id: 'pt', label: 'Part-time', note: '18 months', months: 18 },
              { id: 'ft', label: 'Full-time', note: '12 months', months: 12 },
            ]}
            facts={[
              'FEE-HELP: $0 upfront, defer the lot and repay through tax if eligible',
              'Pay as you study, trimester by trimester',
              'Pay up front, in full or subject by subject, or mix the two',
              'Withdraw before a subject\u2019s census date and pay nothing for it',
            ]}
            talkHref="#talk"
          />
        </Section>

        <Section id="stories" eyebrow="Graduate stories" title="Who else has done this?">
          <StoriesMatched prompt="Before counselling, I was..." filters={aipcStoryFilters} stories={aipcStories} />
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="size-4 fill-coral text-coral" aria-hidden />
            <span>
              <span className="font-medium text-foreground">{aipcReviews.score}</span> from {aipcReviews.count} graduate reviews <Placeholder className="ml-1 align-middle" />
            </span>
            <a href="#stories" className="font-medium text-primary underline underline-offset-4 hover:no-underline">
              Read all
            </a>
          </p>
        </Section>

        <Section id="compare" eyebrow="Comparison" title="How does it compare with a university?" tone="muted">
          <CompareTable rows={aipcCompare} usLabel="AIPC Master of Counselling" themLabel="University Master of Counselling" note={aipcCompareNote} />
        </Section>

        <Section id="credit" eyebrow="Credit" title="Will my experience count?" intro="Relevant prior study and work experience may count towards the degree. Answer three questions for an indication. The formal assessment is free once you enrol.">
          <Callout eyebrow="Check your credit">
            <InstantCheck title="Check if your experience may count" questions={aipcCreditQuestions} resolve={resolveCredit} ctaLabel="Check" />
          </Callout>
        </Section>

        <Section id="questions" eyebrow="Questions" title="What else do people ask?" tone="muted" dense>
          <Expander title={`${aipcQuestions.length} questions, answered`}>
            <dl className="flex flex-col gap-4">
              {aipcQuestions.map((q) => (
                <div key={q.q} className="flex flex-col gap-1">
                  <dt className="font-medium text-foreground">{q.q}</dt>
                  <dd className="text-pretty">{q.a}</dd>
                </div>
              ))}
            </dl>
          </Expander>
        </Section>

        <Section id="guide" eyebrow="Course guide" title="Can I read it all later?">
          <Callout eyebrow="Course guide">
            <EnquiryForm title="Full course details to help you decide" intro="Subjects, placement, fees, credit and pathways, as a PDF. We only need an email address." routes={aipcGuideRoutes} cta="Email me the guide" emailOnly />
          </Callout>
        </Section>

        <Section id="start" eyebrow="Intakes" title="When can I start?" tone="muted">
          <DateList
            items={AIPC_COURSE.intakes.map((d, i) => ({ when: d, detail: i === 0 ? 'Trimester 1, 2027' : 'Applications open' }))}
            action={
              <p className="text-sm text-muted-foreground">
                Four intakes a year.{' '}
                <a href="/aipc/apply" className="underline underline-offset-4">
                  Start your application
                </a>
              </p>
            }
          />
        </Section>

        <Section id="structure" eyebrow="Course structure" title="What will I study, trimester by trimester?" dense>
          <Expander title={`Show the ${AIPC_COURSE.standard.subjects} subjects`}>
            <CourseBreakdown breakdown={aipcBreakdown} />
          </Expander>
        </Section>
        <section id="formal" aria-labelledby="formal-title" className="hairline-t scroll-mt-20 border-border bg-muted">
          <div className="mx-auto flex max-w-[960px] flex-col gap-4 px-6 py-8">
            <FormalHeading />
            <Expander title="Show the formal details">
              <FormalDetails rows={aipcFormal} links={aipcLinks} />
            </Expander>
          </div>
        </section>
      </main>
    </PersonaShell>
  )
}

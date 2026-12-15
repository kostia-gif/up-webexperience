'use client'

import { Briefcase, Download, MessageCircle, Star } from 'lucide-react'
import { InPageNav } from '@/components/course/above-fold'
import { CourseBreakdown, FormalDetails, FormalHeading } from '@/components/modules/compliance'
import { EarningPotential } from '@/components/modules/earning-potential'
import { EnquiryForm } from '@/components/modules/enquiry-form'
import { FeesSimple } from '@/components/modules/fees-simple'
import { CourseOutcomes } from '@/components/modules/framing'
import { InstantCheck } from '@/components/modules/instant-check'
import { PeopleCards } from '@/components/modules/people-cards'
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
  aipcJobsNearYou,
  aipcQuestions,
  aipcReviews,
  aipcStories,
  aipcStoryFilters,
  aipcTeachers,
  resolveCredit,
} from '@/lib/personas/data/aipc'
import { aipcBreakdown, aipcFormal, aipcLinks } from '@/lib/personas/data/compliance'
import { aipcOutcomes } from '@/lib/personas/data/framing'
import { aipcLike, aipcPhases } from '@/lib/personas/data/real-terms'
import { BRANDS, PERSONAS } from '@/lib/personas/registry'
import { LightButton, LightHero } from './billboard'
import { RouteProvider, RoutingChips, useRoute } from './route-context'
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
  const ctx = useRoute()
  const isField = ctx?.route === 'field'
  return (
    <PersonaShell
      brand="aipc"
      applyHref="#start"
      reviewer={{
        forWho: `${PERSONAS.sarah.name} (lead) and ${PERSONAS.dan.name} (second), on one page. ${PERSONAS.sarah.oneLine}`,
        testing: 'Whether a short, plainly written course page with a course specialist as the main action leads to more conversations than an apply-first page. The routing chips under the hero switch the sub-line, the specialist intro and every confirmation; "Working and thinking about a change" also opens the jobs panel.',
        note: 'Copy written in a plain Australian register: no sales phrasing, outcomes stated as capabilities. Teaching staff, graduate stories, reviews, job counts and the university comparison are placeholders. Figures use the 2027 structure.',
      }}
      mainAction={{ label: 'Talk to a course specialist', href: '#talk' }}
      secondaryAction={{ label: 'Download the course guide', href: '#guide' }}
      talk={{ phone: BRANDS.aipc.phone, person: 'a course specialist', canned: aipcChat, what: 'a 20-minute conversation' }}
    >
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
              {ctx?.current?.heroSub ?? DEFAULT_SUB} Next intake starts <span className="font-medium text-foreground">{AIPC_COURSE.intakes[0]}</span>.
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
        <RoutingChips />
        <InPageNav items={NAV} />

        <CourseOutcomes headline="What will I be able to do?" image="/images/aipc/placement.png" imageAlt="A counselling student in a supervised placement session" outcomes={aipcOutcomes} />

        <Section id="earn" eyebrow="Career outcomes" title="What jobs and pay can I expect?" tone="muted">
          <EarningPotential e={aipcEarnings} />
          <Expander key={String(isField)} title="Jobs and pay near you" open={isField}>
            <div className="flex flex-col gap-4 text-foreground">
              <p className="flex items-start gap-2 text-[15px] leading-relaxed">
                <Briefcase className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="font-display text-2xl font-bold leading-none">{aipcJobsNearYou.count.toLocaleString('en-AU')}</span> counselling roles advertised {aipcJobsNearYou.window}
                  <Placeholder className="ml-2 align-middle" />
                </span>
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Job titles">
                {aipcJobsNearYou.titles.map((t) => (
                  <li key={t} className="rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">Source: {aipcJobsNearYou.source}. Live count is illustrative in this prototype.</p>
            </div>
          </Expander>
        </Section>

        <Section id="like" eyebrow="The course" title="How does the course work?">
          <WhatItsLike {...aipcLike} />
        </Section>

        <Section id="journey" eyebrow="Course overview" title="What will my 18 months look like?">
          <WhatYouDo phases={aipcPhases} />
        </Section>

        <Section id="tutors" eyebrow="Your teaching staff" title="Who will teach me?" intro="Counsellors who teach on the degree and continue to practise.">
          <PeopleCards people={aipcTeachers} />
        </Section>

        <Section id="talk" eyebrow="Talk to us" title="Can I talk to someone first?" intro="A 20-minute conversation with a practising counsellor about the course, how it fits your situation, and any credit for prior study. Request a call back, or pick a time.">
          <Callout eyebrow="Request a call back, or pick a time">
            <SpecialistPanel
              specialists={[
                { name: 'Dr Helen Whitmore', years: '30 years practising', expertise: 'Community mental health, clinical supervision', photo: '/images/aipc/program-director.png' },
                { name: 'Daniel Okafor', years: '12 years practising', expertise: 'Youth and family counselling, credit for prior experience', photo: '/images/advisors/aipc-daniel.png' },
                { name: 'Megan Hart', years: '9 years practising', expertise: 'Relationship counselling, career changers', photo: '/images/advisors/aipc-megan.png' },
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
                <a href="#start" className="underline underline-offset-4">
                  Apply (not in prototype)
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

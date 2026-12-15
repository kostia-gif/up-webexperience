'use client'

import { ArrowDown, CalendarClock, MessageCircle } from 'lucide-react'
import { InPageNav } from '@/components/course/above-fold'
import { CourseBreakdown, FormalDetails, FormalHeading } from '@/components/modules/compliance'
import { EarningPotential } from '@/components/modules/earning-potential'
import { EnquiryForm } from '@/components/modules/enquiry-form'
import { FeesSimple } from '@/components/modules/fees-simple'
import { CourseOutcomes } from '@/components/modules/framing'
import { InstantCheck } from '@/components/modules/instant-check'
import { Callout, WhatYouDo } from '@/components/modules/real-terms'
import { StartSection } from '@/components/modules/start-section'
import { StudentWorkWall } from '@/components/modules/student-work-wall'
import { Expander, Section } from '@/components/modules/ui'
import { creativeMediaLevel4 } from '@/lib/courses'
import { cmBreakdown, cmFormal, cmLinks } from '@/lib/personas/data/compliance'
import { cmOutcomes } from '@/lib/personas/data/framing'
import { cmLike, cmPhases } from '@/lib/personas/data/real-terms'
import { CM, cmAdvisor, cmAdvisorRoutes, cmChat, cmEarnings, cmFundingQuestions, cmWorks, resolveCmFunding } from '@/lib/personas/data/yoobee'
import { BRANDS, PERSONAS } from '@/lib/personas/registry'
import { Billboard, HeroButton } from './billboard'
import { RouteProvider, RoutingChips, useRoute } from './route-context'
import { PersonaShell } from './shell'

const NAV: [string, string][] = [
  ['#start', 'When can I start?'],
  ['#outcomes-card', 'What will I do?'],
  ['#earn', 'Jobs and pay'],
  ['#journey', '19 weeks'],
  ['#work', 'Student work'],
  ['#fees', 'Cost'],
  ['#advisor', 'Talk to someone'],
  ['#structure', 'What will I study?'],
  ['#formal', 'The formal bit'],
]


export const CM_FEE_FACTS = [
  'Fees Free: eligible domestic students pay nothing in their first year of tertiary study',
  'Pay up front, in full, before the start date',
  'Split payments weekly or monthly across the course, interest free',
  'StudyLink loan and living costs if Fees Free is used up',
]

export function YoobeeCreativeMediaPage() {
  return (
    <RouteProvider routes={cmAdvisorRoutes}>
      <Body />
    </RouteProvider>
  )
}

function Body() {
  const ctx = useRoute()
  return (
    <PersonaShell
      brand="yoobee"
      applyHref="#start"
      applyLabel="Enrol"
      reviewer={{
        forWho: `${PERSONAS['plan-b'].name} (64% of Yoobee students). ${PERSONAS['plan-b'].oneLine}`,
        testing: 'Whether the Option A billboard leading straight to cost and a start date, followed by outcomes and what you will make, is enough for an adult with commitments to enrol. Compare with the online-only view.',
        note: 'Hero leads straight into the Option A start-date band, with enrol or enquire in one place. The timetable is stated plainly: two live classes a day, 10am and 1pm; part-time over 38 weeks for people keeping a job.',
      }}
      mainAction={{ label: 'Start 8 Feb 2027', href: '#start' }}
      secondaryAction={{ label: 'Enquire first', href: '#advisor' }}
      talk={{ phone: BRANDS.yoobee.phone, person: 'Sam', canned: cmChat, what: 'a 15-minute call' }}
    >
      <main className="pb-24 sm:pb-0">
        <Billboard
          eyebrow={`Yoobee · ${CM.short} · ${CM.weeks} weeks · Online or on campus`}
          title={
            <>
              Turn your passion <span className="text-coral">into a new path.</span>
            </>
          }
          sub={ctx?.current?.heroSub ?? 'Animation, film and design in one certificate. Full-time over 19 weeks, or part-time over 38 if you are keeping a job. Next class starts 8 February 2027.'}
          image="/images/yoobee/hero-home-studio.png"
          facts={[
            { label: 'Length', value: `${CM.weeks} weeks, or 38 part-time` },
            { label: 'Where', value: 'Online, or Auckland, Wellington, Christchurch' },
            { label: 'You need', value: '16+, NCEA Level 2' },
            { label: 'Cost', value: '$4,753 total. Free if you qualify for Fees Free', placeholder: true },
          ]}
          actions={
            <>
              <HeroButton href="#start" primary>
                <ArrowDown className="size-5" aria-hidden /> Start 8 Feb 2027
              </HeroButton>
              <HeroButton href="#start">
                <CalendarClock className="size-5" aria-hidden /> Start later
              </HeroButton>
              <HeroButton href="#advisor">
                <MessageCircle className="size-5" aria-hidden /> Talk to an advisor
              </HeroButton>
            </>
          }
          footnote="84% of last year's graduates were in creative work or further study within six months (placeholder). Entry is open from 16 with NCEA Level 2."
        />

        <RoutingChips />

        <StartSection
          intakes={[
            { label: '8 Feb 2027', tag: 'Next intake', status: 'open' },
            { label: '12 Jul 2027', tag: 'Mid-year', status: 'open' },
          ]}
          groups={[
            { legend: 'How will you study?', icon: 'none', items: [{ name: 'Online, full-time', note: '19 weeks' }, { name: 'Online, part-time', note: '38 weeks' }, { name: 'On campus', note: 'Auckland, Wellington, Christchurch' }] },
          ]}
          advisor={{ name: cmAdvisor.name, role: 'course advisor', photo: cmAdvisor.photo, href: '#advisor' }}
          enquiryRoutes={cmAdvisorRoutes}
          intro="Choose a date and how you will study, then leave your name and number. We hold your place for 7 days and text you. No payment or application yet. Or enquire first if you have questions."
          confirmHold="Your place is held for 7 days. This is not an enrolment and nothing is decided until you confirm. We have texted you, and Sam will call to talk through Fees Free and your start."
        />

        <InPageNav items={NAV} />

        <CourseOutcomes
          headline="What will I be able to do?"
          image="/images/yoobee/mc-design.png"
          imageAlt="A student reviewing a poster layout on screen"
          outcomes={cmOutcomes}
          link={{ label: 'View student portfolios', href: '#work' }}
        />

        <Section id="earn" eyebrow="Career outcomes" title="What jobs and pay can I expect?" tone="muted">
          <EarningPotential e={cmEarnings} />
        </Section>

        <Section id="journey" eyebrow="Course overview" title="What will my 19 weeks look like?" intro={cmLike}>
          <WhatYouDo phases={cmPhases} />
        </Section>

        <section id="work" aria-labelledby="work-title" className="hairline-t scroll-mt-20 border-border bg-muted py-8 md:py-12">
          <div className="mx-auto flex max-w-[960px] flex-col gap-1 px-6 pb-6">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">Student portfolios</p>
            <h2 id="work-title" className="font-display text-3xl font-bold uppercase leading-none tracking-tight text-balance md:text-4xl">
              What do students actually make?
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground text-pretty">Work by recent students, credited to each student. It shows the standard you can expect to reach.</p>
          </div>
          <StudentWorkWall disciplines={[]} works={cmWorks} />
        </section>

        <Section id="fees" eyebrow="What it costs" title="What does it cost and how do I pay?">
          <FeesSimple
            total={4753}
            totalNote="Tuition $4,464.72, levy $102.50 and software $186. Nothing extra. Free if you qualify for Fees Free: check below."
            currency="NZD"
            plans={[
              { id: 'ft', label: 'Full-time', note: '19 weeks', months: 4.5 },
              { id: 'pt', label: 'Part-time', note: '38 weeks', months: 9 },
            ]}
            facts={CM_FEE_FACTS}
            talkHref="#advisor"
            talkLabel="a quick call with Sam"
          />
          <Callout eyebrow="Fees Free eligibility">
            <InstantCheck title="Am I eligible for Fees Free?" intro="Three questions. Fees Free covers the first year of tertiary study for New Zealand citizens and residents." questions={cmFundingQuestions} resolve={(a) => resolveCmFunding(a, { enrol: '#start', talk: '#advisor' })} ctaLabel="Check" placeholderNote="Fees Free rules as published for 2027, to be confirmed." />
          </Callout>
        </Section>

        <Section id="advisor" eyebrow="Contact" title="Can I talk to someone first?" tone="muted">
          <Callout eyebrow="Request a call or email">
            <EnquiryForm title={`Talk to ${cmAdvisor.name}`} intro={cmAdvisor.line} routes={cmAdvisorRoutes} cta="Request contact" slots={{ what: 'a 15-minute call', withWho: cmAdvisor.name }} />
          </Callout>
        </Section>

        <Section id="structure" eyebrow="Course structure" title="What will I study, week by week?" dense>
          <Expander title={`4 modules, ${creativeMediaLevel4.formal.credits} credits, ${CM.weeks} weeks`}>
            <CourseBreakdown breakdown={cmBreakdown} />
          </Expander>
        </Section>
        <section id="formal" aria-labelledby="formal-title" className="hairline-t scroll-mt-20 border-border bg-muted">
          <div className="mx-auto flex max-w-[960px] flex-col gap-4 px-6 py-8">
            <FormalHeading />
            <Expander title="Show the formal details">
              <FormalDetails rows={cmFormal} links={cmLinks} />
            </Expander>
          </div>
        </section>
      </main>
    </PersonaShell>
  )
}

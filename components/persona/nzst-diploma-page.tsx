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
import {
  DIP,
  dipAdvisor,
  dipAdvisorRoutes,
  dipBreakdown,
  dipChat,
  dipEarnings,
  dipFaqs,
  dipFee,
  dipFormal,
  dipFundingQuestions,
  dipGraduates,
  dipLike,
  dipLinks,
  dipOutcomes,
  dipPhases,
  dipRegions,
  resolveDipFunding,
} from '@/lib/personas/data/nzst-diploma'
import { BRANDS, PERSONAS } from '@/lib/personas/registry'
import { Billboard, HeroButton } from './billboard'
import { RouteProvider, RoutingChips, useRoute } from './route-context'
import { PersonaShell } from './shell'

const NAV: [string, string][] = [
  ['#start', 'When can I start?'],
  ['#outcomes-card', 'What will I do?'],
  ['#earn', 'Jobs and pay'],
  ['#journey', '32 weeks'],
  ['#work', 'Where are graduates?'],
  ['#fees', 'Cost'],
  ['#advisor', 'Talk to someone'],
  ['#structure', 'What will I study?'],
  ['#formal', 'The formal bit'],
]

export function NzstDiplomaPage() {
  return (
    <RouteProvider routes={dipAdvisorRoutes}>
      <Body />
    </RouteProvider>
  )
}

function Body() {
  const ctx = useRoute()
  return (
    <PersonaShell
      brand="nzst"
      applyHref="#start"
      applyLabel="Enrol"
      reviewer={{
        forWho: `${PERSONAS.dreams.name} (Level 4 and 5 Tourism, 24% of NZST enrolments). ${PERSONAS.dreams.oneLine}`,
        testing: 'The Yoobee template applied to NZST: billboard straight into a start date with enrol or enquire, outcomes, where graduates are, fees and an advisor. Does the same flow work for a similar audience buying the chance to travel?',
        note: 'Course facts (length, fees, intakes, campuses, entry, careers, special features) are from the live NZST page. Graduate photos, locations, employers and earnings are placeholders.',
      }}
      mainAction={{ label: 'Start 8 Feb 2027', href: '#start' }}
      secondaryAction={{ label: 'Enquire first', href: '#advisor' }}
      talk={{ phone: BRANDS.nzst.phone, person: 'Aroha', canned: dipChat, what: 'a 15-minute call' }}
    >
      <main className="pb-24 sm:pb-0">
        <Billboard
          eyebrow={`NZST · ${DIP.short} · ${DIP.weeks} weeks · 5 campuses`}
          title={
            <>
              Turn a love of travel <span className="text-coral">into a career.</span>
            </>
          }
          sub={ctx?.current?.heroSub ?? 'A Level 5 diploma in how tourism businesses run: operations, marketing, sustainability and customer service, with study tours, job fairs and a Walt Disney World case study. Next intake starts 8 February 2027.'}
          image="/images/nzst/grad-queenstown.png"
          facts={[
            { label: 'Length', value: `${DIP.weeks} weeks` },
            { label: 'Where', value: DIP.campuses.join(', ') },
            { label: 'You need', value: 'NCEA Level 3, or a Level 4 tourism qualification' },
            { label: 'Cost', value: `${dipFee} plus $${DIP.levy} levy. Free if you qualify for Fees Free` },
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
          footnote="Graduates work as front desk agents, tour guides, travel agents, concierges, airline sales staff and shore excursion staff, in New Zealand and overseas."
        />

        <RoutingChips />

        <StartSection
          intakes={[
            { label: '8 Feb 2027', tag: 'Next intake', status: 'open' },
            { label: '31 May 2027', tag: 'Mid-year', status: 'open' },
          ]}
          groups={[
            { legend: 'Which campus is closest?', items: DIP.campuses.map((c) => ({ name: c })) },
            { legend: 'Morning or afternoon classes?', icon: 'none', items: [{ name: 'Morning' }, { name: 'Afternoon' }] },
          ]}
          advisor={{ name: dipAdvisor.name, role: 'course advisor', photo: dipAdvisor.photo, href: '#advisor' }}
          enquiryRoutes={dipAdvisorRoutes}
          intro="Choose a date, a campus and a class time, then leave your name and number. We hold your place for 7 days and text you. No payment or application yet. Or enquire first if you have questions."
          confirmHold="Your place is held for 7 days. This is not an enrolment and nothing is decided until you confirm. We have texted you, and Aroha will call to talk through Fees Free and your start."
        />

        <InPageNav items={NAV} />

        <CourseOutcomes
          headline="What will I be able to do?"
          image="/images/nzst/grad-rotorua.png"
          imageAlt="A graduate guiding a tour group through geothermal terraces"
          outcomes={dipOutcomes}
          link={{ label: 'See where graduates are working', href: '#work' }}
        />

        <Section id="earn" eyebrow="Career outcomes" title="What jobs and pay can I expect?" tone="muted">
          <EarningPotential e={dipEarnings} />
        </Section>

        <Section id="journey" eyebrow="Course overview" title="What will my 32 weeks look like?" intro={dipLike}>
          <WhatYouDo phases={dipPhases} />
        </Section>

        <section id="work" aria-labelledby="work-title" className="hairline-t scroll-mt-20 border-border bg-muted py-8 md:py-12">
          <div className="mx-auto flex max-w-[960px] flex-col gap-1 px-6 pb-6">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">Where graduates are</p>
            <h2 id="work-title" className="font-display text-3xl font-bold uppercase leading-none tracking-tight text-balance md:text-4xl">
              Where are graduates working now?
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground text-pretty">Recent graduates and where they are working now. Names, employers and photos are placeholders.</p>
          </div>
          <StudentWorkWall disciplines={dipRegions} works={dipGraduates} countNoun="graduates" />
        </section>

        <Section id="fees" eyebrow="Fees" title="What does it cost and how do I pay?">
          <FeesSimple
            total={DIP.fee + DIP.levy}
            totalNote={`${dipFee} course fee plus a $${DIP.levy} student services levy, which covers learning, employment, wellbeing and counselling support. Fees are subject to change. Free if you qualify for Fees Free: check below.`}
            currency="NZD"
            plans={[{ id: 'ft', label: 'Full-time', note: '32 weeks', months: 8 }]}
            facts={[
              'Fees Free: eligible domestic students pay nothing in their first year of tertiary study',
              'StudyLink student loan for the fee, and living costs if eligible',
              'Split payments across the course, interest free',
              'Pay up front, in full, before the start date',
            ]}
            talkHref="#advisor"
            talkLabel="a quick call with Aroha"
          />
          <Callout eyebrow="Fees Free eligibility">
            <InstantCheck title="Am I eligible for Fees Free?" intro="Three questions. Fees Free covers the first year of tertiary study for New Zealand citizens and residents." questions={dipFundingQuestions} resolve={resolveDipFunding} ctaLabel="Check" placeholderNote="Fees Free rules as published for 2027, to be confirmed." />
          </Callout>
        </Section>

        <Section id="advisor" eyebrow="Contact" title="Can I talk to someone first?" tone="muted">
          <Callout eyebrow="Request a call or email">
            <EnquiryForm title={`Talk to ${dipAdvisor.name}`} intro={dipAdvisor.line} routes={dipAdvisorRoutes} cta="Request contact" slots={{ what: 'a 15-minute call', withWho: dipAdvisor.name }} />
          </Callout>
        </Section>

        <Section id="questions" eyebrow="Questions" title="What else do people ask?" dense>
          <Expander title={`${dipFaqs.length} questions, answered`}>
            <dl className="flex flex-col gap-4">
              {dipFaqs.map((q) => (
                <div key={q.q} className="flex flex-col gap-1">
                  <dt className="font-medium text-foreground">{q.q}</dt>
                  <dd className="text-pretty">{q.a}</dd>
                </div>
              ))}
            </dl>
          </Expander>
        </Section>

        <Section id="structure" eyebrow="Course structure" title="What will I study, week by week?" tone="muted" dense>
          <Expander title={`8 modules, 120 credits, ${DIP.weeks} weeks`}>
            <CourseBreakdown breakdown={dipBreakdown} />
          </Expander>
        </Section>
        <section id="formal" aria-labelledby="formal-title" className="hairline-t scroll-mt-20 border-border">
          <div className="mx-auto flex max-w-[960px] flex-col gap-4 px-6 py-8">
            <FormalHeading />
            <Expander title="Show the formal details">
              <FormalDetails rows={dipFormal} links={dipLinks} />
            </Expander>
          </div>
        </section>
      </main>
    </PersonaShell>
  )
}

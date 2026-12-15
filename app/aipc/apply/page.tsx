import type { Metadata } from 'next'
import { ApplyStart } from '@/components/persona/apply-start'
import { AIPC_COURSE } from '@/lib/personas/data/aipc'

export const metadata: Metadata = { title: 'Start your application | Master of Counselling | AIPC' }

export default function Page() {
  return (
    <ApplyStart
      c={{
        brand: 'aipc',
        course: 'Master of Counselling',
        courseHref: '/aipc/master-of-counselling',
        verb: 'Apply',
        intakes: AIPC_COURSE.intakes,
        minutes: 15,
        steps: [
          { title: 'About you', detail: 'Name, contact details, citizenship or residency, and your Unique Student Identifier if you have one.' },
          { title: 'Your qualifications', detail: 'Your bachelor degree and any counselling or related study. Upload transcripts, or send them later.' },
          { title: 'Credit for prior learning', detail: 'Optional. Tell us about relevant study or experience and we assess it at no cost.' },
          { title: 'Intake, pace and payment', detail: 'Choose your trimester, full-time or part-time, and FEE-HELP or pay-as-you-go.' },
          { title: 'Review and submit', detail: 'Check everything, then submit. A course specialist confirms your place within two working days.' },
        ],
        need: ['Photo ID', 'Bachelor degree transcript or testamur', 'Tax file number, if applying for FEE-HELP', 'Evidence of relevant experience, if claiming credit'],
        advisor: { name: 'a course specialist', href: '/aipc/master-of-counselling#talk' },
      }}
    />
  )
}

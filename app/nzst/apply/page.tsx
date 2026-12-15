import type { Metadata } from 'next'
import { ApplyStart } from '@/components/persona/apply-start'
import { DIP } from '@/lib/personas/data/nzst-diploma'

export const metadata: Metadata = { title: 'Start your enrolment | Diploma in Tourism & Travel Management | NZST' }

export default function Page() {
  return (
    <ApplyStart
      c={{
        brand: 'nzst',
        course: DIP.short,
        courseHref: '/nzst/diploma-tourism-travel',
        verb: 'Enrol',
        intakes: DIP.intakes.map((d) => `${d}, all campuses`),
        minutes: 10,
        steps: [
          { title: 'About you', detail: 'Name, date of birth, contact details and your National Student Number if you have one.' },
          { title: 'Campus, intake and class time', detail: 'One of five campuses, February or May, morning or afternoon block.' },
          { title: 'Entry and Fees Free', detail: 'NCEA Level 3 or a Level 4 tourism qualification, or special admission from 20. Quick Fees Free check.' },
          { title: 'Review and confirm', detail: 'Check the details and confirm. A course advisor texts you the next steps.' },
        ],
        need: ['Photo ID', 'NCEA record of achievement, or evidence of work experience', 'RealMe login, for Fees Free and StudyLink'],
        advisor: { name: 'a course advisor', href: '/nzst/diploma-tourism-travel#advisor' },
      }}
    />
  )
}

import type { Metadata } from 'next'
import { ApplyStart } from '@/components/persona/apply-start'

export const metadata: Metadata = { title: 'Start your enrolment | Certificate in Creative Media | Yoobee' }

export default function Page() {
  return (
    <ApplyStart
      c={{
        brand: 'yoobee',
        course: 'Certificate in Creative Media (Level 4)',
        courseHref: '/yoobee/creative-media',
        verb: 'Enrol',
        intakes: ['8 February 2027', '12 July 2027'],
        minutes: 10,
        steps: [
          { title: 'About you', detail: 'Name, date of birth, contact details and your National Student Number if you have one.' },
          { title: 'Intake and how you will study', detail: 'February or July; online full-time, online part-time, or on campus.' },
          { title: 'Entry and Fees Free', detail: 'NCEA Level 2 or equivalent, and a quick check of your Fees Free eligibility.' },
          { title: 'Review and confirm', detail: 'Check the details and confirm. You get your login and the week-one brief by email.' },
        ],
        need: ['Photo ID', 'NCEA record of achievement, or equivalent', 'RealMe login, for Fees Free and StudyLink'],
        advisor: { name: 'a course advisor', href: '/yoobee/creative-media#advisor' },
      }}
    />
  )
}

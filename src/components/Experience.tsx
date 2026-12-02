import { asset } from '../utils/assets'

interface Role {
  title: string
  date: string
  bullets: string[]
}

interface Job {
  company: string
  location: string
  roles: Role[]
}

const jobs: Job[] = [
  {
    company: 'Dayforce',
    location: 'North York, ON',
    roles: [
      {
        title: 'Customer Deployment Consultant',
        date: 'Nov 2025 - Present',
        bullets: [
          'Continued with Dayforce following its acquisition of Agentnoon.',
          'Gather enterprise customer requirements for Strategic Workforce Planning and translate business needs into configuration requirements, documented workflows, and Jira stories for Product and Engineering.',
          'Investigate access-control, scenario, formula, and data-export issues; document reproduction steps and expected behaviour, coordinate with Engineering and QA, and validate reported fixes.',
          'Support data imports and integration planning by clarifying source fields, mapping needs, file formats, and SFTP requirements with customer and internal technical teams.',
          'Deliver customer training and develop user guides and Help Center content covering data imports, platform configuration, and workforce planning workflows.',
        ],
      },
    ],
  },
  {
    company: 'Agentnoon',
    location: 'Richmond Hill, ON',
    roles: [
      {
        title: 'Customer Success Manager, AI Focus',
        date: 'Apr 2025 - Nov 2025',
        bullets: [
          'Supported deployment and adoption across 18 enterprise and mid-market customers representing $878K ARR, assisting with discovery, onboarding, launch planning, training, and workflow alignment.',
          'Monitored engagement in Pylon and Mixpanel to identify adoption risks and prioritize follow-up; synthesized customer feedback for product improvements and supported QBRs and success planning.',
        ],
      },
    ],
  },
  {
    company: 'Karis Disability Services',
    location: 'London, ON',
    roles: [
      {
        title: 'Digital Consultant',
        date: 'Sep 2024 - Dec 2024',
        bullets: [
          'Conducted user research on the AlayaCare client portal and delivered practical platform customization recommendations to improve accessibility and everyday usability.',
        ],
      },
    ],
  },
  {
    company: 'CIBC via Ivey Digital Innovation Studio',
    location: 'Remote',
    roles: [
      {
        title: 'AI Enablement Consultant',
        date: 'Jun 2024 - Jul 2024',
        bullets: [
          'Designed a 3-stage AI enablement and governance framework (AI Committee, centralized resource hub, and Center of Excellence); earned the Team Impact Award.',
        ],
      },
    ],
  },
  {
    company: 'EdTech Lab, Ivey Business School',
    location: 'Remote, Canada',
    roles: [
      {
        title: 'Learning Development Assistant',
        date: 'May 2024 - Aug 2024',
        bullets: [
          'Evaluated digital learning tools, supported platform integration, and streamlined content deployment workflows to improve course accessibility and learner engagement.',
        ],
      },
    ],
  },
  {
    company: 'HackerRank',
    location: 'Remote, India',
    roles: [
      {
        title: 'Customer Success Specialist',
        date: 'Jul 2022 - Jul 2023',
        bullets: [
          'Managed onboarding and customer success for 200+ APAC SMB clients, increased platform adoption by 30% and improved CSAT to 89%.',
          'Provided API and integration onboarding guidance, led Engage no-code hackathon microsite deployments, and received a Spot Award.',
        ],
      },
      {
        title: 'Technical Support Engineer',
        date: 'Jun 2021 - Jul 2022',
        bullets: [
          'Resolved 100+ complex customer issues via Zendesk, provided API and security best-practice guidance.',
          'Delivered 15+ custom hiring hackathon microsites across APAC, EMEA, and North America, and earned a Spot Award for Valuable Contribution.',
        ],
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-dark-text">
            Work Experience
          </h2>
          <a
            href={asset('Jasmine_Awatramani_Resume.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 border border-primary-300 dark:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors min-h-[44px]"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Full Resume (PDF)
          </a>
        </div>

        <div className="space-y-10">
          {jobs.map((job, jobIdx) => (
            <div
              key={jobIdx}
              className="relative pl-6 border-l-2 border-primary-200 dark:border-primary-800"
            >
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary-500 border-2 border-white dark:border-dark-bg" />
              <div className="mb-1">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-dark-text">
                  {job.company}
                </h3>
                <p className="text-sm text-gray-500 dark:text-dark-muted">{job.location}</p>
              </div>

              {job.roles.map((role, roleIdx) => (
                <div key={roleIdx} className={roleIdx > 0 ? 'mt-6' : 'mt-3'}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2">
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {role.title}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-dark-muted">
                      {role.date}
                    </span>
                  </div>
                  {role.bullets.length === 1 ? (
                    <p className="text-sm sm:text-base text-gray-600 dark:text-dark-muted leading-relaxed">
                      {role.bullets[0]}
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {role.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-sm sm:text-base text-gray-600 dark:text-dark-muted leading-relaxed flex gap-2"
                        >
                          <span className="text-primary-400 mt-[0.45em] flex-shrink-0 text-[0.7em]">&#8226;</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { asset } from '../utils/assets'

interface Project {
  title: string
  description: string
  github?: string
  links?: { label: string; url: string }[]
  tags?: string[]
  inProgress?: boolean
}

const projects: Project[] = [
  {
    title: 'Predictive Maintenance of an Elevator',
    description:
      'Machine learning approach to anticipating elevator maintenance needs before failures happen.',
    github: 'https://github.com/jazzy28/Predictive-Maintenance-of-an-Elevator',
    links: [
      { label: 'IEEE Paper', url: 'https://ieeexplore.ieee.org/document/9456133' },
      {
        label: 'Springer Chapter',
        url: 'https://link.springer.com/chapter/10.1007/978-981-16-2857-3_32',
      },
    ],
  },
  {
    title: 'Breast Cancer Detection using Machine Learning Algorithms',
    description:
      'Comparing ML classification models for early-stage detection.',
    github:
      'https://github.com/jazzy28/Breast-Cancer-Detection-using-Machine-Learning-algorithms',
    links: [
      {
        label: 'IEEE Paper',
        url: 'https://ieeexplore.ieee.org/document/8974543',
      },
    ],
  },
  {
    title: 'Real-Time Facial Emotion Recognition System with Emoticons',
    description:
      'CNN trained on FER2013 recognizing 6 facial emotions in real time.',
    github:
      'https://github.com/jazzy28/Realtime-facial-emotion-recognition-system-with-emoticons',
    links: [
      {
        label: 'IEEE Paper',
        url: 'https://ieeexplore.ieee.org/document/9250768',
      },
    ],
  },
  {
    title: 'PMOS Wellness Companion',
    description:
      'Building an inclusive, body-respectful routine app for people navigating PMOS, focused on sustainable, individualized lifestyle habits and tracking key markers like vitamins and hemoglobin to help reduce risks like diabetes and thyroid issues.',
    inProgress: true,
  },
  {
    title: 'Accessible Mini-Course: How to Build a Birdhouse',
    description:
      'Designed a 45-minute beginner mini-course in PowerPoint teaching learners how to build a simple birdhouse in five clear steps, created as part of the selection process for the Learning and Development Assistant role at Ivey Business School. Added a dedicated American Sign Language (ASL) section to make the course more inclusive and accessible.',
    tags: ['Instructional Design', 'Accessibility (ASL)', 'PowerPoint', 'Learning and Development'],
    links: [
      {
        label: 'View Presentation',
        url: 'https://iveyca-my.sharepoint.com/:p:/g/personal/jawatramani_msc2024_ivey_ca/cQqHKwyh3wTET6EanEBqXjRmEgUDASLppFwgQmGrLu06yG3n_w',
      },
    ],
  },
  {
    title: 'The Kiss, in Code',
    description:
      "Klimt's The Kiss rebuilt entirely from text characters with Canvas 2D and plain JavaScript, no images or libraries. A live panel types out the real source code as each layer paints, from the gold leaf background to the shimmering mandorla.",
    tags: ['JavaScript', 'Canvas 2D', 'Generative Art', 'Creative Coding'],
    links: [
      {
        label: 'View Live',
        url: import.meta.env.BASE_URL + 'the-kiss/',
      },
    ],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 bg-warm-50 dark:bg-dark-surface">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-dark-text mb-8 text-center">
          Projects
        </h2>

        <div className="bg-white dark:bg-dark-bg rounded-xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden mb-8">
          <div className="grid md:grid-cols-2">
            <a
              href="https://www.figma.com/proto/NMo8ROcGXAf4hUbi7DwzNK/FlexiHR?node-id=133-8&t=SIkF2fHr0RCwqV7i-1"
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden"
            >
              <img
                src={asset('images/flexihr-prototype.png')}
                alt="FlexiHR Figma prototype showing the AI-powered payroll assistant interface"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </a>
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-1 text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full">
                  Featured Case Study
                </span>
                <span className="text-xs text-gray-500 dark:text-dark-muted">
                  Ivey MSc Venturing Field Project (Fall 2024)
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-dark-text mb-1">
                FlexiHR: AI-Powered Global Payroll Assistant
              </h3>
              <p className="text-sm text-gray-500 dark:text-dark-muted mb-4">
                Prototype Co-Lead and MVP Testing Lead (Team of 6)
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-2 text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
                  <span className="text-primary-400 mt-[0.45em] flex-shrink-0 text-[0.7em]">&#8226;</span>
                  <span>
                    <strong className="text-gray-800 dark:text-gray-200">Discovery and Validation:</strong>{' '}
                    Interviewed 15+ startup founders and industry experts; found over 70% still rely on manual payroll with compliance risks, and 43% plan to invest in payroll automation.
                  </span>
                </li>
                <li className="flex gap-2 text-sm text-gray-600 dark:text-dark-muted leading-relaxed">
                  <span className="text-primary-400 mt-[0.45em] flex-shrink-0 text-[0.7em]">&#8226;</span>
                  <span>
                    <strong className="text-gray-800 dark:text-gray-200">Strategy and Solution:</strong>{' '}
                    Benchmarked Deel, Justworks, Remote, Gusto, and Rippling, then designed an AI-powered payroll, localized tax compliance, and document-verification assistant for global startup teams under 50 people, backed by a 3-phase rollout plan.
                  </span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.figma.com/proto/NMo8ROcGXAf4hUbi7DwzNK/FlexiHR?node-id=133-8&t=SIkF2fHr0RCwqV7i-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors min-h-[44px]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Explore Figma Prototype
                </a>
                <a
                  href="https://www.ivey.uwo.ca/msc/courses/venturing-field-project/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 dark:border-dark-border text-gray-700 dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-surface text-sm font-medium rounded-lg transition-colors min-h-[44px]"
                >
                  About Ivey VFP
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-dark-bg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-dark-text leading-snug">
                  {project.title}
                </h3>
                {project.inProgress && (
                  <span className="flex-shrink-0 px-2 py-1 text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full">
                    In Progress
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-600 dark:text-dark-muted leading-relaxed mb-4">
                {project.description}
              </p>

              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-dark-surface text-gray-600 dark:text-dark-muted rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-dark-muted border border-gray-200 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-surface rounded-lg transition-colors min-h-[44px]"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    GitHub
                  </a>
                )}
                {project.links?.map((link, lIdx) => (
                  <a
                    key={lIdx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors min-h-[44px]"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { asset } from '../utils/assets'

interface Award {
  title: string
  date: string
  link?: string
}

const awards: Award[] = [
  {
    title: 'First Place, IDIC x FSRA Case Competition',
    date: 'Apr 2024',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7185791846529314817/',
  },
  { title: "MSc Ivey Dean's Honour List", date: 'Feb 2025' },
  { title: 'Team Impact Award', date: 'Sep 2024' },
  { title: 'Impact Player FY 2022 APAC, HackerRank', date: 'Jan 2023' },
  { title: 'Spot Award, HackerRank', date: 'Apr 2023' },
  { title: 'Spot Award, HackerRank', date: 'Dec 2021' },
  { title: 'Contribution Queen and Most Hard-Working Group Member, MScA', date: 'Nov 2024' },
]

const certifications = [
  'Microsoft Azure Developer Associate (AZ-204)',
  'Microsoft Azure Fundamentals (AZ-900)',
  'Scrum Fundamentals Certified (SFC)',
  'Cisco Cybersecurity Essentials',
  'Python for Data Science',
]

const leadership = [
  'VP Technology, Ivey MSc PM Club',
  'MSc Ambassador, Ivey',
  'Member, Women of Customer Success',
  'Global Ambassador, WomenTech Network',
  'Campus Lead, Scaler Achiever Club',
  'Team Leader, Umeed: A Drop of Hope',
]

export default function Honours() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-dark-text mb-8 text-center">
          Honours, Awards and Certifications
        </h2>

        <div className="grid gap-8 lg:grid-cols-2 mb-10">
          <div>
            <div className="rounded-xl overflow-hidden mb-6 shadow-md">
              <img
                src={asset('images/ivey-case-comp.jpg')}
                alt="Jasmine at the Ivey IDIC x FSRA Case Competition, holding the first place award"
                className="w-full h-56 sm:h-64 object-cover"
              />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">
              Awards
            </h3>
            <ul className="space-y-3">
              {awards.map((award, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-primary-500 mt-0.5 flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </span>
                  <div>
                    <span className="text-sm sm:text-base text-gray-700 dark:text-dark-muted">
                      {award.link ? (
                        <a
                          href={award.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 dark:text-primary-400 hover:underline"
                        >
                          {award.title}
                        </a>
                      ) : (
                        award.title
                      )}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-dark-muted">
                      {award.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-sm bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-lg"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">
                Leadership and Community
              </h3>
              <ul className="space-y-2">
                {leadership.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-sm sm:text-base text-gray-600 dark:text-dark-muted flex items-start gap-2"
                  >
                    <span className="text-warm-500 mt-[0.45em] flex-shrink-0 text-[0.7em]">&#8226;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

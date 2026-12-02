interface Degree {
  school: string
  location: string
  degree: string
  date: string
  gpa: string
  highlights: string[]
}

const degrees: Degree[] = [
  {
    school: 'Ivey Business School, Western University',
    location: 'London, ON',
    degree: 'MSc in Digital Management',
    date: 'Sep 2023 - Dec 2024',
    gpa: 'CGPA: 3.9/4',
    highlights: ["Dean's Honour List", 'First Place, IDIC x FSRA Case Competition'],
  },
  {
    school: 'Amity University',
    location: 'Noida, India',
    degree: 'B.Tech. in Information Technology',
    date: 'Jul 2017 - Jun 2021',
    gpa: 'CGPA: 3.7/4',
    highlights: ['Top 10% of Class'],
  },
]

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-dark-text mb-8 text-center">
          Education
        </h2>

        <div className="space-y-6">
          {degrees.map((deg, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
                    {deg.school}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-dark-muted">{deg.location}</p>
                </div>
                <span className="text-sm text-gray-500 dark:text-dark-muted flex-shrink-0">
                  {deg.date}
                </span>
              </div>
              <p className="font-medium text-gray-800 dark:text-gray-200 mb-1">{deg.degree}</p>
              <p className="text-sm text-gray-600 dark:text-dark-muted">{deg.gpa}</p>
              {deg.highlights.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {deg.highlights.map((h, hIdx) => (
                    <span
                      key={hIdx}
                      className="px-3 py-1 text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

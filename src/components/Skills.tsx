interface SkillGroup {
  category: string
  items: string[]
}

const skillGroups: SkillGroup[] = [
  {
    category: 'Implementation',
    items: [
      'Requirements gathering',
      'Workflow documentation',
      'Onboarding',
      'Training',
      'UAT support',
      'Stakeholder coordination',
    ],
  },
  {
    category: 'AI and Automation',
    items: ['Codex', 'Claude', 'Cursor', 'AI Agents', 'API integrations', 'Workflow automation'],
  },
  {
    category: 'Tools',
    items: [
      'Jira',
      'Confluence',
      'Pylon',
      'Salesforce',
      'ChurnZero',
      'Zendesk',
      'Looker',
      'Productboard',
      'Figma',
      'GitBook',
    ],
  },
]

export default function Skills() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-warm-50 dark:bg-dark-surface">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-dark-text mb-8 text-center">
          Skills and Tools
        </h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-dark-bg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border"
            >
              <h3 className="text-base font-semibold text-gray-900 dark:text-dark-text mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, iIdx) => (
                  <span
                    key={iIdx}
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-dark-muted rounded-lg"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

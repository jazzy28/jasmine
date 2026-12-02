import { asset } from '../utils/assets'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-surface py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-semibold text-gray-900 dark:text-dark-text">
              Jasmine Awatramani
            </p>
            <p className="text-sm text-gray-500 dark:text-dark-muted mt-1">
              Toronto, ON
            </p>
            <a
              href="mailto:jasmineawatramani@gmail.com"
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline mt-1 inline-block"
            >
              jasmineawatramani@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={asset('Jasmine_Awatramani_Resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-dark-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors min-h-[44px] flex items-center"
            >
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/jasmine-awatramani"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-dark-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors min-h-[44px] flex items-center"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/jazzy28"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-dark-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors min-h-[44px] flex items-center"
            >
              GitHub
            </a>
            <a
              href="https://music.youtube.com/@jasmineawatramani1318?si=rMoN3S7SPeKtbjbU&drli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-dark-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors min-h-[44px] flex items-center"
            >
              YouTube Music
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600">
          Made with care by Jasmine Awatramani.
        </div>
      </div>
    </footer>
  )
}

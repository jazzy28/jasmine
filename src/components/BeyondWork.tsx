import { asset } from '../utils/assets'

export default function BeyondWork() {
  return (
    <section id="beyond-work" className="py-16 sm:py-24 px-4 sm:px-6 bg-warm-50 dark:bg-dark-surface">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-dark-text mb-4 text-center">
          Beyond Work
        </h2>
        <p className="text-center text-gray-600 dark:text-dark-muted mb-10 max-w-2xl mx-auto">
          The things that keep me grounded, curious, and smiling outside of work.
        </p>

        <div className="space-y-10">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl overflow-hidden shadow-md">
              <img
                src={asset('images/st-johns.jpg')}
                alt="Jasmine at Signal Hill in St. John's, Newfoundland"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-3">
                Solo Travel
              </h3>
              <p className="text-base text-gray-600 dark:text-dark-muted leading-relaxed">
                My first solo trip was to St. John's, Newfoundland. Standing on Signal
                Hill, looking out at the Atlantic, I felt something shift. That trip
                built a lasting confidence and curiosity for exploring new places on my
                own. There is something powerful about navigating unfamiliar cities by
                yourself, meeting strangers, and discovering that you are braver than
                you thought.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-center md:order-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-3">
                Sunsets, Concerts and Music
              </h3>
              <p className="text-base text-gray-600 dark:text-dark-muted leading-relaxed mb-3">
                I love chasing golden-hour sunsets by the water, going to live concerts,
                and sharing music. Music is my reset button. Whether it is a quiet
                evening playlist or a packed arena, it always brings me back to center.
              </p>
              <a
                href="https://music.youtube.com/@jasmineawatramani1318?si=rMoN3S7SPeKtbjbU&drli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline font-medium min-h-[44px]"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228 18.228 15.432 18.228 12 15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z" />
                </svg>
                Listen on YouTube Music
              </a>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md md:order-1">
              <img
                src={asset('images/sunset.jpg')}
                alt="Golden-hour sunset by the water"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="bg-white dark:bg-dark-bg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-3">
                Everyday Joys
              </h3>
              <p className="text-base text-gray-600 dark:text-dark-muted leading-relaxed">
                Dancing, hitting the gym, cafe-hopping for a good cup of coffee,
                experimenting with cooking, and spending time with friends. These
                little moments make everything else worthwhile.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-bg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-3">
                Always Learning and Giving Back
              </h3>
              <p className="text-base text-gray-600 dark:text-dark-muted leading-relaxed mb-3">
                I invest in stocks and follow global markets, read about tech and
                world events, and mentor women in STEM with resume and job-search
                support. Staying curious and helping others grow is a big part of
                who I am.
              </p>
              <a
                href="https://topmate.io/jasmine_awatramani"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline font-medium min-h-[44px]"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book a mentoring session on Topmate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

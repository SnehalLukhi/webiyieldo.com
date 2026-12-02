import { Btn } from './ui'
import AnimatedSection from './AnimatedSection'

/** Closing panel: jade slab with a diagonal pattern and two buttons. */
const CTASection = ({
  heading = 'Ready to grow faster?',
  sub = 'Get a free strategy session and tailored quote.',
  primary = { to: '/contact', label: 'Get Started' },
  secondary = { to: '/service', label: 'See Services' },
  onPrimaryClick,
}) => (
  <section className="py-16 sm:py-24">
    <div className="wrap">
      <AnimatedSection>
        <div className="relative overflow-hidden rounded-[28px] bg-jade-700 px-6 py-14 text-white shadow-panel sm:px-14 sm:py-20">
          <div className="diag-bg absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-jade-400/40 blur-[90px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-graphite/40 blur-[90px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="font-display text-[2rem] font-extrabold leading-[1.08] text-white sm:text-5xl">{heading}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/90">{sub}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Btn to={primary.to} variant="light" onClick={onPrimaryClick}>
                {primary.label}
              </Btn>
              {secondary && (
                <Btn to={secondary.to} variant="ghost" arrow={false} className="!border-white/60 !text-white hover:!bg-white/10">
                  {secondary.label}
                </Btn>
              )}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
)

export default CTASection

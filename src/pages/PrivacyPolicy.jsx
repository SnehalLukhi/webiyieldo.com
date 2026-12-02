import AnimatedSection from '../components/AnimatedSection'
import { PageHero, Section } from '../components/ui'
import { PRIVACY, SITE } from '../data/content'
import useDocTitle from '../utils/useDocTitle'

const PrivacyPolicy = () => {
  useDocTitle(PRIVACY.title)

  return (
    <>
      <PageHero title={PRIVACY.title} sub={<p>Last updated: {new Date().toLocaleDateString()}</p>} />

      <Section className="py-16 sm:py-24">
        <div className="wrap-narrow space-y-5">
          {PRIVACY.sections.map((s, i) => (
            <AnimatedSection key={s.title} delay={0.03}>
              <section className="card flex gap-5 p-6 sm:p-8" aria-labelledby={`pp-${i}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-graphite font-mono text-sm font-semibold text-jade-400">{i + 1}</span>
                <div className="min-w-0 text-body">
                  <h2 id={`pp-${i}`} className="font-display text-xl font-extrabold text-graphite">
                    {s.title}
                  </h2>
                  {s.paras.map((p) => (
                    <p key={p} className="mt-3">
                      {p}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-jade-700">
                      {s.list.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  )}
                  {s.contact && (
                    <p className="mt-3 rounded-xl bg-sage-50 p-4">
                      <strong className="text-graphite">Email:</strong>{' '}
                      <a href={`mailto:${SITE.email}`} className="font-semibold text-jade-800 underline underline-offset-2">
                        {SITE.email}
                      </a>
                      <br />
                      <strong className="text-graphite">Address:</strong> {SITE.address.join(', ')}
                    </p>
                  )}
                </div>
              </section>
            </AnimatedSection>
          ))}
        </div>
      </Section>
    </>
  )
}

export default PrivacyPolicy

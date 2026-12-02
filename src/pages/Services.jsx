import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import SmartImage from '../components/SmartImage'
import { CheckItem, PageHero, Section, SectionHead } from '../components/ui'
import { SERVICES_PAGE as P } from '../data/content'
import { track } from '../utils/tracking'
import useDocTitle from '../utils/useDocTitle'

const Em = ({ children }) => <strong className="font-semibold text-jade-300">{children}</strong>

const Services = () => {
  useDocTitle('Services')

  return (
    <>
      <PageHero
        badge={P.badge}
        badgeIcon={Sparkles}
        title={P.titleA}
        accent={P.titleAccent}
        sub={
          <p>
            {P.subA} <Em>{P.subEm}</Em> {P.subB}
          </p>
        }
      />

      <Section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={P.gridHead.title} accent={P.gridHead.accent} sub={P.gridHead.sub} />
          <AnimatedSection delay={0.1} className="mt-10">
            <AdBanner title={P.banner.title} image={P.banner.image} href="/offer" onClick={() => track('ad_click', { location: 'services_top_ad' })} />
          </AnimatedSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {P.services.map((s, i) => (
              <AnimatedSection key={s.title} delay={0.05 * i}>
                <article className="card card-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative">
                    <SmartImage
                      src={s.image}
                      alt={s.title}
                      className="h-44 w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                      placeholder={<s.icon className="h-10 w-10" aria-hidden="true" />}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite/55 to-transparent" aria-hidden="true" />
                    <span className="icon-tile absolute -bottom-5 left-5 border-4 border-white !bg-jade-700 !text-white">
                      <s.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-9">
                    <h3 className="font-display text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-[15px] text-body">{s.description}</p>
                    <ul className="mt-4 space-y-2 text-[14.5px] text-body">
                      {s.features.map((f) => (
                        <CheckItem key={f}>{f}</CheckItem>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                      <div className="font-mono text-[13px] font-semibold text-jade-800">{s.price}</div>
                      <Link to={`/service/${s.slug}`} className="link-arrow">
                        Learn More
                        <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHead title={P.process.title} accent={P.process.accent} sub={P.process.sub} />
          <ol className="mt-14 grid gap-5 md:grid-cols-2">
            {P.process.steps.map((s, i) => (
              <li key={s.step}>
                <AnimatedSection delay={0.06 * i}>
                  <div className="card-dark card-hover flex h-full gap-5 p-6">
                    <span className="font-mono text-4xl font-semibold leading-none text-jade-400">{s.step}</span>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="icon-tile !h-9 !w-9">
                          <s.icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-lg font-extrabold text-paper">{s.title}</h3>
                      </div>
                      <p className="mt-3 text-fog">{s.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Why choose */}
      <Section tone="sage" className="py-20 sm:py-28">
        <div className="diag-soft absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHead title={P.why.title} accent={P.why.accent} sub={P.why.sub} align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {P.why.stats.map((s, i) => (
              <AnimatedSection key={s.l} delay={0.1 + i * 0.1}>
                <div className="card card-hover p-6 text-center">
                  <span className="icon-tile mx-auto">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="mt-4 font-mono text-4xl font-semibold text-jade-700">{s.n}</div>
                  <div className="mt-1 text-[15px] font-medium text-mute">{s.l}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {P.why.items.map((s, i) => (
              <AnimatedSection key={s.title} delay={0.2 + i * 0.1}>
                <div className="card card-hover h-full p-6">
                  <span className="icon-tile">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] text-body">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        heading={P.cta.heading}
        sub={P.cta.sub}
        primary={P.cta.primary}
        secondary={P.cta.secondary}
        onPrimaryClick={() => track('cta_click', { location: 'services_bottom_cta' })}
      />
    </>
  )
}

export default Services

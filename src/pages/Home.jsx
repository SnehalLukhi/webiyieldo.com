import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import SmartImage from '../components/SmartImage'
import Testimonials from '../components/Testimonials'
import YieldStack from '../components/YieldStack'
import { Badge, Btn, CheckItem, Section, SectionHead } from '../components/ui'
import { HOME } from '../data/content'
import { track } from '../utils/tracking'
import useDocTitle from '../utils/useDocTitle'

const Home = () => {
  useDocTitle()
  const rowRef = useRef(null)
  const reduce = useReducedMotion()

  const scrollRow = (dir) => {
    const el = rowRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 300), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div>
      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-graphite pb-28 sm:pb-32">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-28 -top-28 h-[30rem] w-[30rem] rounded-full bg-jade-500/25 blur-[110px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-44 -left-24 h-[26rem] w-[26rem] rounded-full bg-jade-700/25 blur-[120px]" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-14 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.05}>
              <Badge icon={Sparkles}>{HOME.badge}</Badge>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <h1 className="mt-6 font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-paper sm:text-6xl lg:text-[4.4rem]">
                {HOME.titleA} <span className="accent">{HOME.titleAccent}</span>
                <br /> {HOME.titleB}
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.25}>
              <p className="lede mt-6 max-w-xl">{HOME.sub}</p>
            </AnimatedSection>
            <AnimatedSection delay={0.35}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Btn to="/contact" onClick={() => track('cta_click', { location: 'home_hero_primary' })}>
                  {HOME.primary}
                </Btn>
                <Btn to="/service" variant="ghost" arrow={false}>
                  {HOME.secondary}
                </Btn>
              </div>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.25} direction="left">
              <YieldStack />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats strip, straddling the dark and light bands */}
      <div className="wrap relative z-10 -mt-16 sm:-mt-[4.5rem]">
        <AnimatedSection>
          <dl className="card grid grid-cols-2 divide-line sm:divide-x lg:grid-cols-4">
            {HOME.stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col px-5 py-6 text-center sm:px-6 sm:py-8 ${i % 2 === 1 ? 'border-l border-line sm:border-l-0' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''}`}>
                <dt className="order-2 mt-1 text-[13.5px] font-medium text-mute">{s.label}</dt>
                <dd className="font-mono text-3xl font-semibold tracking-tight text-jade-700 sm:text-[2.2rem]">{s.number}</dd>
              </div>
            ))}
          </dl>
        </AnimatedSection>
      </div>

      {/* Trust strip */}
      <section className="py-10 sm:py-12">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {HOME.trust.map((t) => (
            <div key={t.label} className="inline-flex items-center gap-2.5 font-display text-[15px] font-bold text-graphite">
              <t.icon className="h-5 w-5 text-jade-700" aria-hidden="true" /> {t.label}
            </div>
          ))}
        </div>
      </section>

      {/* Services carousel */}
      <Section className="pb-20 pt-6 sm:pb-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHead {...HOME.servicesHead} />
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollRow(-1)} aria-label="Previous services" className="flex h-12 w-12 items-center justify-center rounded-xl border border-graphite/20 bg-white text-graphite transition-colors hover:border-jade-700 hover:bg-jade-700 hover:text-white">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => scrollRow(1)} aria-label="Next services" className="flex h-12 w-12 items-center justify-center rounded-xl border border-graphite/20 bg-white text-graphite transition-colors hover:border-jade-700 hover:bg-jade-700 hover:text-white">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <AnimatedSection delay={0.1} className="mt-10">
            <AdBanner title={HOME.banner.title} image={HOME.banner.image} href="/offer" onClick={() => track('ad_click', { location: 'home_top_ad' })} />
          </AnimatedSection>
        </div>

        <div
          ref={rowRef}
          tabIndex={0}
          role="region"
          aria-label="Services carousel"
          className="snap-row wrap mt-10 flex gap-5 overflow-x-auto pb-6 pt-2 [scroll-padding-left:1.25rem] sm:[scroll-padding-left:2rem]"
        >
          {HOME.services.map((s) => (
            <div key={s.title} className="w-[84%] shrink-0 sm:w-[350px]">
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
                  <div className="mt-auto pt-6">
                    <Link to={s.link} className="link-arrow">
                      Learn More
                      <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Section>

      {/* Why choose */}
      <Section tone="sage" className="py-20 sm:py-28">
        <div className="diag-soft absolute inset-0" aria-hidden="true" />
        <div className="wrap relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHead title={HOME.why.title} accent={HOME.why.accent} sub={HOME.why.sub} />
            </div>
          </div>
          <div className="space-y-5 lg:col-span-7">
            {HOME.why.items.map((item, i) => (
              <AnimatedSection key={item.title} delay={0.1 + i * 0.1}>
                <div className="card card-hover flex gap-5 p-6 sm:p-7">
                  <span className="icon-tile !h-12 !w-12">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-body">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Process: vertical timeline */}
      <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHead title={HOME.process.title} accent={HOME.process.accent} sub={HOME.process.sub} />
            </div>
          </div>
          <ol className="relative space-y-6 lg:col-span-7">
            <span className="tl-line absolute bottom-6 left-[22px] top-6 w-px" aria-hidden="true" />
            {HOME.process.steps.map((s, i) => (
              <li key={s.step} className="relative pl-16">
                <span className="absolute left-0 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-jade-500 font-mono text-[13px] font-semibold text-graphite shadow-[0_0_0_6px_rgb(var(--graphite))]">
                  {s.step}
                </span>
                <AnimatedSection delay={0.08 * i}>
                  <div className="card-dark card-hover p-6">
                    <div className="flex items-center gap-3">
                      <span className="icon-tile">
                        <s.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-xl font-extrabold text-paper">{s.title}</h3>
                    </div>
                    <p className="mt-3 text-fog">{s.description}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Revenue engine */}
      <Section tone="white" className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={HOME.engine.title} accent={HOME.engine.accent} sub={HOME.engine.sub} align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME.engine.items.map((item, i) => (
              <AnimatedSection key={item.title} delay={0.08 * i}>
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <div className="p-6">
                    <span className="icon-tile">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-[15px] text-body">{item.description}</p>
                  </div>
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="mt-auto h-36 w-full"
                    placeholder={<item.icon className="h-9 w-9" aria-hidden="true" />}
                  />
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <Testimonials items={HOME.testimonials} />

      <CTASection
        heading={HOME.cta.heading}
        sub={HOME.cta.sub}
        primary={HOME.cta.primary}
        secondary={HOME.cta.secondary}
        onPrimaryClick={() => track('cta_click', { location: 'home_bottom_cta' })}
      />
    </div>
  )
}

export default Home

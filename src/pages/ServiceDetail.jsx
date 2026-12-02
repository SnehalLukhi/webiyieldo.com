import { useId, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowRight, BarChart3, DollarSign, Rocket, Search, Share2, Target, TrendingUp } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SmartImage from '../components/SmartImage'
import { Btn, CheckItem, PageHero, Section, SectionHead } from '../components/ui'
import { HOME, SERVICES_PAGE, SERVICE_DETAIL as D } from '../data/content'
import { track } from '../utils/tracking'
import useDocTitle from '../utils/useDocTitle'

const BADGE_ICONS = { 'search-arbitrage': Search, 'social-media-marketing': Share2, monetisation: DollarSign, digitalmarketing: BarChart3, 'conversion-optimization': Target, 'growth-marketing': Rocket }

/** Closing call-to-action slab used on the detail pages. */
const PlanCTA = ({ title, sub, to, label }) => (
  <section className="pb-20 sm:pb-28">
    <div className="wrap">
      <AnimatedSection>
        <div className="on-dark relative overflow-hidden rounded-[28px] bg-graphite p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="grid-bg absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-jade-500/30 blur-[90px]" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold text-paper sm:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-fog">{sub}</p>
          </div>
          <div className="relative mt-7 lg:mt-0">
            <Btn to={to} onClick={() => track('cta_click', { location: `detail_${to}` })}>
              {label}
            </Btn>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
)

const BulletCard = ({ icon: Icon, title, desc, bullets, delay = 0, className = '' }) => (
  <AnimatedSection delay={delay} className={className}>
    <article className="card card-hover h-full p-6 sm:p-7">
      {Icon && (
        <span className="icon-tile">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <h3 className={`font-display text-lg font-extrabold sm:text-xl ${Icon ? 'mt-5' : ''}`}>{title}</h3>
      {desc && <p className="mt-2 text-[15px] text-body">{desc}</p>}
      {bullets && (
        <ul className="mt-4 space-y-2 text-[14.5px] text-body">
          {bullets.map((b) => (
            <CheckItem key={b}>{b}</CheckItem>
          ))}
        </ul>
      )}
    </article>
  </AnimatedSection>
)

/* ---------- Search arbitrage ---------- */
const SearchArbitrage = ({ d }) => (
  <>
    <PageHero badge={d.badge} badgeIcon={Search} title={d.title} sub={<p>{d.tagline}</p>} />

    <Section className="py-20 sm:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <AnimatedSection delay={0.1} className="lg:col-span-6">
          <SmartImage src={d.heroImage} alt={d.heroAlt} className="h-[300px] w-full rounded-[22px] shadow-panel sm:h-[380px]" placeholder={<Search className="h-12 w-12" aria-hidden="true" />} />
        </AnimatedSection>
        <AnimatedSection delay={0.2} className="lg:col-span-6">
          <div className="space-y-4">
            {d.intro.map((p) => (
              <p key={p} className="lede">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8">
            <Btn to={d.cta.to}>{d.cta.label}</Btn>
          </div>
        </AnimatedSection>
      </div>
    </Section>

    <Section tone="white" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHead title={d.stack.title} sub={d.stack.sub} />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {d.stack.cards.map((c, i) => (
            <BulletCard key={c.title} {...c} delay={0.06 * i} className={i === d.stack.cards.length - 1 && d.stack.cards.length % 2 === 1 ? 'lg:col-span-2' : ''} />
          ))}
        </div>
      </div>
    </Section>

    <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="wrap relative">
        <SectionHead title={d.showcase.title} sub={d.showcase.sub} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.showcase.cards.map((c, i) => (
            <AnimatedSection key={c.title} delay={0.08 * i}>
              <article className="card-dark card-hover group h-full overflow-hidden">
                <SmartImage src={c.img} alt={c.title} className="h-40 w-full" imgClassName="h-full w-full object-cover opacity-90 transition-transform duration-[900ms] group-hover:scale-105" placeholder={<Search className="h-9 w-9" aria-hidden="true" />} />
                <div className="p-6">
                  <h3 className="font-display text-lg font-extrabold text-paper">{c.title}</h3>
                  <ul className="mt-4 space-y-2 text-[14.5px] text-fog">
                    {c.bullets.map((b) => (
                      <CheckItem key={b} dark>
                        {b}
                      </CheckItem>
                    ))}
                  </ul>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </Section>

    <Section className="py-20 sm:py-28">
      <div className="wrap">
        <ol className="grid gap-5 lg:grid-cols-3">
          {d.engine.map((s, i) => (
            <li key={s.title} className="relative">
              <AnimatedSection delay={0.1 * i} className="h-full">
                <div className="card card-hover h-full overflow-hidden">
                  <SmartImage src={s.img} alt={s.title} className="h-44 w-full" placeholder={<s.icon className="h-10 w-10" aria-hidden="true" />} />
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-jade-700">0{i + 1}</span>
                      <h3 className="font-display text-xl font-extrabold">{s.title}</h3>
                    </div>
                    <p className="mt-2 text-body">{s.text}</p>
                  </div>
                </div>
              </AnimatedSection>
              {i < d.engine.length - 1 && (
                <span className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-jade-700 text-white lg:flex" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  </>
)

/* ---------- Social media marketing: tabbed channel playbooks ---------- */
const SocialMedia = ({ d }) => {
  const [active, setActive] = useState(0)
  const base = useId()
  const tabRefs = useRef([])
  const items = d.playbooks.items

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowRight') next = (active + 1) % items.length
    if (e.key === 'ArrowLeft') next = (active - 1 + items.length) % items.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = items.length - 1
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const cur = items[active]

  return (
    <>
      <PageHero badge={d.badge} badgeIcon={Share2} title={d.title} sub={<p>{d.tagline}</p>} />

      <Section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={d.playbooks.title} sub={d.playbooks.sub} />
          <div className="mt-10">
            <div role="tablist" aria-label={d.playbooks.title} onKeyDown={onKeyDown} className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-sage-50 p-1 sm:inline-flex">
              {items.map((it, i) => (
                <button
                  key={it.title}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  type="button"
                  id={`${base}-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls={`${base}-panel`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="seg-item inline-flex shrink-0 items-center gap-2"
                  data-active={active === i}
                >
                  <it.icon className="h-4 w-4" aria-hidden="true" />
                  {it.title}
                </button>
              ))}
            </div>

            <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} tabIndex={0} className="mt-6">
              <AnimatedSection key={cur.title}>
                <div className="card grid overflow-hidden lg:grid-cols-12">
                  <SmartImage
                    src={cur.img}
                    fallback={d.playbooks.fallbackImg}
                    alt={cur.title}
                    className="h-60 w-full lg:col-span-5 lg:h-full lg:min-h-[420px]"
                    placeholder={<cur.icon className="h-12 w-12" aria-hidden="true" />}
                  />
                  <div className="p-6 sm:p-9 lg:col-span-7">
                    <h3 className="font-display text-2xl font-extrabold sm:text-3xl">{cur.title}</h3>
                    <ul className="mt-6 grid gap-x-8 gap-y-3 text-[15px] text-body sm:grid-cols-2">
                      {cur.bullets.map((b) => (
                        <CheckItem key={b}>{b}</CheckItem>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sage" className="py-20 sm:py-28">
        <div className="diag-soft absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHead title={d.get.title} sub={d.get.sub} align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.get.items.map((x, i) => (
              <AnimatedSection key={x.t} delay={0.08 * i}>
                <div className="card card-hover h-full p-6">
                  <span className="font-mono text-sm font-semibold text-jade-700">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-extrabold">{x.t}</h3>
                  <p className="mt-2 text-[15px] text-body">{x.d}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <div className="pt-20 sm:pt-28">
        <PlanCTA title={d.cta.title} sub={d.cta.sub} to={d.cta.to} label={d.cta.label} />
      </div>
    </>
  )
}

/* ---------- Monetisation ---------- */
const Monetisation = ({ d }) => (
  <>
    <PageHero
      badge={d.badge}
      badgeIcon={DollarSign}
      title={d.title}
      sub={<p>{d.tagline}</p>}
      aside={<SmartImage src={d.heroImage} fallback={d.heroFallback} alt={d.heroAlt} eager className="h-[260px] w-full rounded-[22px] border border-white/15 shadow-panel sm:h-[340px]" placeholder={<DollarSign className="h-12 w-12" aria-hidden="true" />} />}
    />

    <Section className="py-16 sm:py-20">
      <div className="wrap grid gap-5 md:grid-cols-3">
        {d.overview.map((s, i) => (
          <AnimatedSection key={s.title} delay={0.1 * i}>
            <div className="card card-hover h-full p-6">
              <span className="icon-tile">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-5 font-display text-xl font-extrabold">{s.title}</div>
              <p className="mt-2 text-body">{s.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>

    {d.blocks.map((b, bi) => (
      <Section key={b.title} tone={bi === 1 ? 'white' : 'paper'} className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHead title={b.title} sub={b.sub} />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {b.cards.map((c, i) => (
              <BulletCard key={c.title} title={c.title} bullets={c.bullets} delay={0.05 * i} />
            ))}
          </div>
        </div>
      </Section>
    ))}

    <div className="pt-8 sm:pt-12">
      <PlanCTA title={d.cta.title} sub={d.cta.sub} to={d.cta.to} label={d.cta.label} />
    </div>
  </>
)

/* ---------- Digital marketing ---------- */
const DigitalMarketing = ({ d }) => (
  <>
    <PageHero badge={d.badge} badgeIcon={BarChart3} title={d.title} sub={<p>{d.tagline}</p>} />
    {d.sections.map((sec, idx) => (
      <Section key={sec.heading} tone={idx % 2 === 1 ? 'white' : 'paper'} className="py-16 sm:py-24">
        <div className="wrap">
          <AnimatedSection className="flex items-end gap-5">
            <span className="font-mono text-4xl font-semibold leading-none text-jade-700">0{idx + 1}</span>
            <h2 className="h-section">{sec.heading}</h2>
          </AnimatedSection>
          <div className="mt-8 h-px w-full bg-gradient-to-r from-jade-600 via-line to-transparent" aria-hidden="true" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {sec.cards.map((c, i) => (
              <BulletCard key={c.title} {...c} delay={0.08 * i} />
            ))}
          </div>
        </div>
      </Section>
    ))}
    <div className="pt-20 sm:pt-28">
      <PlanCTA title={d.cta.title} sub={d.cta.sub} to={d.cta.to} label={d.cta.label} />
    </div>
  </>
)

/* ---------- Generic detail built from the home and services cards ---------- */
const Generic = ({ slug }) => {
  const home = HOME.services.find((s) => s.link === `/service/${slug}`)
  const page = SERVICES_PAGE.services.find((s) => s.slug === slug)
  const Icon = BADGE_ICONS[slug] || TrendingUp
  return (
    <>
      <PageHero badge={page.title} badgeIcon={Icon} title={home.title} sub={<p>{home.description}</p>}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Btn to="/quote">Get Quote</Btn>
          <Btn to="/service" variant="ghost" arrow={false}>
            Our Services
          </Btn>
        </div>
      </PageHero>

      <Section className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHead title={home.title} sub={page.description} />
              <p className="mt-6 inline-block rounded-xl bg-sage px-4 py-2 font-mono text-[13px] font-semibold text-jade-800">{page.price}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {home.features.map((f, i) => (
                <AnimatedSection key={f} delay={0.07 * i}>
                  <div className="card card-hover flex items-center gap-4 p-5">
                    <span className="icon-tile">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display font-bold">{f}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection delay={0.2} className="mt-6">
              <div className="card-sage p-6">
                <ul className="grid gap-x-8 gap-y-3 text-[15px] text-body sm:grid-cols-2">
                  {page.features.map((f) => (
                    <CheckItem key={f}>{f}</CheckItem>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Section>

      <PlanCTA title={`Get ${home.title}`} sub={home.description} to="/quote" label="Get Quote" />
    </>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const data = D[slug]
  const isGeneric = slug === 'conversion-optimization' || slug === 'growth-marketing'
  const known = Boolean(data) || isGeneric

  const title = isGeneric ? HOME.services.find((s) => s.link === `/service/${slug}`).title : data?.title
  useDocTitle(known ? title : 'Service not found')

  if (!known) {
    return (
      <section className="py-24">
        <div className="wrap-narrow text-center">
          <h1 className="font-display text-4xl font-extrabold">Service not found</h1>
          <div className="mt-8 flex justify-center">
            <Btn to="/service">Back to Services</Btn>
          </div>
        </div>
      </section>
    )
  }

  if (isGeneric) return <Generic slug={slug} />
  if (slug === 'search-arbitrage') return <SearchArbitrage d={data} />
  if (slug === 'social-media-marketing') return <SocialMedia d={data} />
  if (slug === 'monetisation') return <Monetisation d={data} />
  return <DigitalMarketing d={data} />
}


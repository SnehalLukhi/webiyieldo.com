import { Sparkles } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SmartImage from '../components/SmartImage'
import { Accordion, Btn, CheckItem, PageHero, Section } from '../components/ui'
import { OFFER } from '../data/content'
import { track } from '../utils/tracking'
import useDocTitle from '../utils/useDocTitle'

const Offer = () => {
  useDocTitle(OFFER.title)

  return (
    <>
      <PageHero badge={OFFER.badge} badgeIcon={Sparkles} title={OFFER.title} sub={<p>{OFFER.sub}</p>} />

      <Section className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-6">
            <h2 className="h-section">{OFFER.getTitle}</h2>
            <ul className="mt-7 space-y-4 text-[16px] text-body">
              {OFFER.bullets.map((b) => (
                <CheckItem key={b}>{b}</CheckItem>
              ))}
            </ul>
            <div className="mt-9">
              <Btn to="/contact" onClick={() => track('cta_click', { location: 'offer_top_cta' })}>
                {OFFER.cta}
              </Btn>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15} direction="left" className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[28px] bg-sage" aria-hidden="true" />
              <SmartImage src={OFFER.image} alt={OFFER.imageAlt} className="relative h-[280px] w-full rounded-[22px] shadow-panel sm:h-[380px]" placeholder={<Sparkles className="h-12 w-12" aria-hidden="true" />} />
            </div>
          </AnimatedSection>
        </div>
      </Section>

      <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h2 className="h-section text-paper">{OFFER.plansTitle}</h2>
          </AnimatedSection>
          <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
            {OFFER.tiers.map((t, i) => (
              <AnimatedSection key={t.name} delay={0.1 * i}>
                <div className={`relative flex h-full flex-col rounded-card border p-7 transition-transform duration-500 hover:-translate-y-1 ${t.featured ? 'border-jade-400 bg-jade-700 text-white shadow-[0_30px_60px_-30px_rgba(16,185,129,0.7)]' : 'border-white/10 bg-graphite-800'}`}>
                  {t.featured && <span className="absolute -top-3 left-7 rounded-lg bg-jade-300 px-3 py-1 font-mono text-[11.5px] font-semibold uppercase tracking-wider text-graphite">Most Popular</span>}
                  <div className="font-display text-lg font-bold">{t.name}</div>
                  <div className="mt-2 font-mono text-4xl font-semibold">{t.price}</div>
                  <ul className={`mt-6 space-y-3 text-[15px] ${t.featured ? 'text-white' : 'text-fog'}`}>
                    {t.items.map((it) => (
                      <CheckItem key={it} dark>
                        {it}
                      </CheckItem>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Btn to="/contact" variant={t.featured ? 'light' : 'primary'} className="w-full" onClick={() => track('cta_click', { location: `offer_tier_${t.name}` })}>
                      Choose {t.name}
                    </Btn>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-20 sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <AnimatedSection className="lg:sticky lg:top-28">
              <h2 className="h-section">{OFFER.faqTitle}</h2>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-8">
            <AnimatedSection delay={0.1}>
              <Accordion items={OFFER.faqs.map((f) => ({ q: f.q, a: <p className="max-w-2xl">{f.a}</p> }))} />
            </AnimatedSection>
          </div>
        </div>
      </Section>
    </>
  )
}

export default Offer

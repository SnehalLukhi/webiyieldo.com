import { CheckCircle, DollarSign, Eye, Sparkles, Target, TrendingUp } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import SmartImage from '../components/SmartImage'
import Testimonials from '../components/Testimonials'
import { PageHero, Section, SectionHead } from '../components/ui'
import { ABOUT } from '../data/content'
import { track } from '../utils/tracking'
import useDocTitle from '../utils/useDocTitle'

const Em = ({ children }) => <strong className="font-semibold text-jade-800">{children}</strong>
const EmDark = ({ children }) => <strong className="font-semibold text-jade-300">{children}</strong>

const About = () => {
  useDocTitle('About')
  const { story, values, mission, vision, team, achievements } = ABOUT
  const badgeIcons = [TrendingUp, DollarSign]

  return (
    <>
      <PageHero
        badge={ABOUT.badge}
        badgeIcon={Sparkles}
        title={ABOUT.titleA}
        accent={ABOUT.titleAccent}
        sub={
          <p>
            {ABOUT.heroA} <EmDark>{ABOUT.heroEm}</EmDark> {ABOUT.heroB}
          </p>
        }
      />

      {/* Who we are */}
      <Section className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-6">
            <p className="kicker mb-4">{story.kicker}</p>
            <h2 className="h-section">{story.title}</h2>
            <p className="lede mt-6">
              {story.p1a} <Em>{story.p1em}</Em> {story.p1b}
            </p>
            <p className="lede mt-4">
              {story.p2a} <Em>{story.p2em}</Em>
              {story.p2b}
            </p>
            <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {story.stats.map((s, i) => (
                <AnimatedSection key={s.l} delay={0.1 + i * 0.08}>
                  <div className="card p-4 text-center">
                    <div className="font-mono text-2xl font-semibold text-jade-700">{s.n}</div>
                    <div className="mt-1 text-[13px] font-medium text-mute">{s.l}</div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15} direction="left" className="lg:col-span-6">
            <div className="relative pb-10 pl-0 pr-0 sm:pl-6 sm:pr-6">
              <div className="absolute inset-y-6 right-0 left-6 rounded-[24px] bg-sage" aria-hidden="true" />
              <SmartImage
                src={story.image}
                fallback={story.imageFallback}
                alt={story.imageAlt}
                className="relative h-[320px] w-full rounded-[22px] shadow-panel sm:h-[400px]"
                placeholder={<Sparkles className="h-12 w-12" aria-hidden="true" />}
              />
              {story.badges.map((b, i) => {
                const Icon = badgeIcons[i]
                return (
                  <div
                    key={b.top}
                    className={`card absolute flex items-center gap-3 px-4 py-3 ${i === 0 ? '-bottom-1 left-2 sm:-left-2' : 'right-2 top-4 sm:-right-2'}`}
                  >
                    <span className="icon-tile">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-lg font-semibold leading-tight text-graphite">{b.top}</div>
                      <div className="text-[12.5px] text-mute">{b.bottom}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Values */}
      <Section tone="white" className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={values.title} accent={values.accent} sub={values.sub} align="center" />
          <AnimatedSection delay={0.1} className="mt-12">
            <AdBanner title={values.banner.title} image={values.banner.image} href="/offer" onClick={() => track('ad_click', { location: 'about_top_ad' })} />
          </AnimatedSection>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.items.map((v, i) => (
              <AnimatedSection key={v.title} delay={0.1 + i * 0.08}>
                <div className="card card-hover h-full p-6">
                  <span className="icon-tile">
                    <v.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold">{v.title}</h3>
                  <p className="mt-2 text-[15px] text-body">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Mission and vision: split-tone */}
      <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative grid gap-5 lg:grid-cols-2">
          {[
            { d: mission, icon: Target },
            { d: vision, icon: Eye },
          ].map(({ d, icon: Icon }, i) => (
            <AnimatedSection key={d.title} delay={0.1 + i * 0.1}>
              <div className="card-dark card-hover h-full p-8 sm:p-10">
                <span className="icon-tile !h-14 !w-14">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-extrabold text-paper">{d.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-fog">
                  {d.aText} <EmDark>{d.em}</EmDark>
                  {d.bText.startsWith(',') ? '' : ' '}
                  {d.bText}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={team.title} accent={team.accent} sub={team.sub} align="center" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {team.members.map((m, i) => (
              <AnimatedSection key={m.name} delay={0.1 + i * 0.1}>
                <div className="card card-hover h-full p-7 text-center">
                  <div className="relative mx-auto h-28 w-28">
                    <SmartImage
                      src={m.image}
                      alt={m.name}
                      className="h-28 w-28 rounded-full border-4 border-white shadow-card"
                      placeholder={<span className="font-display text-4xl font-extrabold">{m.name.charAt(0)}</span>}
                    />
                    <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-jade-700 text-white">
                      <CheckCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold">{m.name}</h3>
                  <div className="mt-1 font-semibold text-jade-700">{m.role}</div>
                  <div className="mt-0.5 font-mono text-[12px] uppercase tracking-wider text-mute">{m.expertise}</div>
                  <p className="mt-3 text-[15px] text-body">{m.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {team.teams.map((t, i) => (
              <AnimatedSection key={t.title} delay={0.1 + i * 0.1}>
                <div className="card-sage flex h-full gap-4 p-6">
                  <span className="icon-tile bg-white">
                    <t.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold">{t.title}</h3>
                    <p className="mt-1.5 text-[15px] text-body">{t.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Achievements */}
      <Section tone="sage" className="py-20 sm:py-28">
        <div className="diag-soft absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHead title={achievements.title} accent={achievements.accent} sub={achievements.sub} align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.items.map((a, i) => (
              <AnimatedSection key={a.title} delay={0.1 + i * 0.08}>
                <div className="card card-hover h-full p-6">
                  <span className="icon-tile">
                    <a.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold">{a.title}</h3>
                  <p className="mt-2 text-[15px] text-body">{a.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <Testimonials items={ABOUT.testimonials} />

      <CTASection
        heading={ABOUT.cta.heading}
        sub={ABOUT.cta.sub}
        primary={ABOUT.cta.primary}
        secondary={ABOUT.cta.secondary}
        onPrimaryClick={() => track('cta_click', { location: 'about_bottom_cta' })}
      />
    </>
  )
}

export default About

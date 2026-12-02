import { Link } from 'react-router-dom'
import { Send, Sparkles, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { Btn, CheckItem, DemoNote, DemoNotice, Field, PageHero, Section, SectionHead } from './ui'
import useDemoForm, { isEmail } from '../utils/useDemoForm'
import useDocTitle from '../utils/useDocTitle'
import { track } from '../utils/tracking'

/**
 * Shared layout for the three service quote pages. Content comes from
 * QUOTE_PAGES in data/content.js. Everything is validated in the browser;
 * nothing is sent anywhere.
 */
const QuotePage = ({ config: c }) => {
  useDocTitle(c.docTitle)
  const allFields = [...c.form.fields, ...(c.form.tail || [])]
  const initial = Object.fromEntries([...allFields.map((f) => [f.name, '']), ...(c.form.chips ? [[c.form.chips.name, []]] : [])])

  const validate = (v) =>
    Object.fromEntries(
      allFields.map((f) => {
        const val = String(v[f.name] || '').trim()
        if (f.required && !val) return [f.name, f.as === 'select' ? `Please choose: ${f.label.toLowerCase()}.` : 'This field is required.']
        if (f.type === 'email' && val && !isEmail(val)) return [f.name, 'That email address does not look right.']
        return [f.name, '']
      })
    )

  const { values, errors, sent, set, onChange, onSubmit, reset } = useDemoForm(initial, validate, c.form.event)

  const toggle = (opt) => {
    const cur = values[c.form.chips.name]
    set(c.form.chips.name, cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt])
  }

  const renderField = (f) => (
    <Field
      key={f.name}
      label={f.required ? `${f.label} *` : f.label}
      name={f.name}
      as={f.as}
      type={f.type}
      options={f.options}
      placeholder={f.placeholder}
      value={values[f.name]}
      onChange={onChange}
      error={errors[f.name]}
      className={f.wide ? 'sm:col-span-2' : ''}
    />
  )

  const sc = c.showcase

  return (
    <>
      <PageHero badge={c.badge} badgeIcon={Sparkles} title={c.titleA} accent={c.titleAccent} titleAfter={c.titleB} sub={<p>{c.sub}</p>}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {c.stats.map((s) => (
            <li key={s.label} className="rounded-card border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm">
              <s.icon className="h-5 w-5 text-jade-400" aria-hidden="true" />
              <div className="mt-2 font-mono text-2xl font-semibold text-paper">{s.value}</div>
              <div className="text-[13px] text-fog">{s.label}</div>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Showcase */}
      <Section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={sc.title} sub={sc.sub} align="center" />
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {sc.cards.map((card, i) => (
              <AnimatedSection key={card.name} delay={0.06 * i} className={i === sc.cards.length - 1 && sc.cards.length % 2 === 1 ? 'lg:col-span-2' : ''}>
                <article className="card card-hover h-full overflow-hidden">
                  <div className="h-1.5 bg-gradient-to-r from-jade-700 via-jade-500 to-jade-300" aria-hidden="true" />
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="icon-tile !h-12 !w-12">
                        <card.icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl font-extrabold">{card.name}</h3>
                        <p className="mt-1 text-body">{card.description}</p>
                        {card.revenue && <span className="mt-3 inline-block rounded-lg bg-sage px-3 py-1 font-mono text-[12.5px] font-semibold text-jade-800">{card.revenue}</span>}
                      </div>
                    </div>
                    <h4 className="mt-6 font-display text-sm font-extrabold uppercase tracking-wider">{sc.featuresLabel}</h4>
                    <ul className={`mt-3 grid gap-x-6 gap-y-2 text-[14.5px] text-body ${sc.cards.length % 2 === 1 && i === sc.cards.length - 1 ? 'sm:grid-cols-2' : ''}`}>
                      {card.features.map((f) => (
                        <CheckItem key={f}>{f}</CheckItem>
                      ))}
                    </ul>
                    <h4 className="mt-6 font-display text-sm font-extrabold uppercase tracking-wider">{sc.benefitsLabel}</h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {card.benefits.map((b) => (
                        <span key={b} className="rounded-lg border border-sage-200 bg-sage-50 px-3 py-1.5 text-[13px] font-semibold text-jade-800">
                          {b}
                        </span>
                      ))}
                    </div>
                    {card.record && (
                      <>
                        <h4 className="mt-6 font-display text-sm font-extrabold uppercase tracking-wider">{sc.recordLabel}</h4>
                        <ul className="mt-3 space-y-2 text-[14.5px] text-body">
                          {card.record.map((r) => (
                            <li key={r} className="flex items-start gap-2.5">
                              <Star className="mt-[0.3em] h-4 w-4 shrink-0 fill-jade-600 text-jade-600" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Framework */}
      {c.framework && (
        <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="wrap relative">
            <SectionHead title={c.framework.title} sub={c.framework.sub} />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {c.framework.items.map((s, i) => (
                <AnimatedSection key={s.title} delay={0.08 * i}>
                  <div className="card-dark card-hover h-full p-6">
                    <span className="font-mono text-sm font-semibold text-jade-400">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-lg font-extrabold text-paper">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] text-fog">{s.description}</p>
                    <ul className="mt-4 space-y-2 text-[14.5px] text-fog">
                      {s.features.map((f) => (
                        <CheckItem key={f} dark>
                          {f}
                        </CheckItem>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Quote form */}
      <Section tone="sage" id="quote-form" className="py-20 sm:py-28">
        <div className="diag-soft absolute inset-0" aria-hidden="true" />
        <div className="wrap-narrow relative">
          <SectionHead title={c.form.title} sub={c.form.sub} align="center" />
          <div className="mt-10">
            {sent ? (
              <DemoNotice title="Thanks - this is a demo form." onReset={reset} />
            ) : (
              <AnimatedSection delay={0.1}>
                <form onSubmit={onSubmit()} noValidate className="card grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2 sm:p-9">
                  {c.form.fields.map(renderField)}
                  {c.form.chips && (
                    <div className="sm:col-span-2">
                      <p className="field-label">{c.form.chips.label}</p>
                      <div className="mt-2 flex flex-wrap gap-2.5">
                        {c.form.chips.options.map((o) => (
                          <button key={o} type="button" className="chip" aria-pressed={values[c.form.chips.name].includes(o)} onClick={() => toggle(o)}>
                            {o}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {(c.form.tail || []).map(renderField)}
                  <div className="sm:col-span-2">
                    <button type="submit" className="btn">
                      {c.form.submit}
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="mt-4 text-[14px] text-body">{c.form.footnote}</p>
                    <DemoNote mailSubject={c.docTitle} />
                  </div>
                </form>
              </AnimatedSection>
            )}
          </div>
        </div>
      </Section>

      {/* Why choose */}
      <Section tone="white" className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={c.why.title} sub={c.why.sub} align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.items.map((f, i) => (
              <AnimatedSection key={f.title} delay={0.08 * i}>
                <div className="card card-hover h-full p-6">
                  <span className="icon-tile">
                    <f.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold">{f.title}</h3>
                  <p className="mt-2 text-[15px] text-body">{f.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-[28px] bg-jade-700 px-6 py-14 text-center text-white shadow-panel sm:px-14 sm:py-16">
              <div className="diag-bg absolute inset-0" aria-hidden="true" />
              <div className="relative mx-auto max-w-3xl">
                <h3 className="font-display text-[1.9rem] font-extrabold leading-tight text-white sm:text-4xl">{c.cta.title}</h3>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">{c.cta.sub}</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Btn to="#quote-form" variant="light" onClick={() => track('cta_click', { location: `${c.form.event}_cta_start` })}>
                    {c.cta.primary}
                  </Btn>
                  <Link to="/contact" className="btn-ghost !border-white/60 !text-white hover:!bg-white/10">
                    {c.cta.secondary}
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}

export default QuotePage

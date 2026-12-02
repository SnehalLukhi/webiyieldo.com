import { Send, Sparkles } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { CheckItem, DemoNote, DemoNotice, Field, PageHero, Section } from '../components/ui'
import { QUOTE } from '../data/content'
import useDemoForm, { isEmail } from '../utils/useDemoForm'
import useDocTitle from '../utils/useDocTitle'

const INITIAL = { name: '', email: '', website: '', monthlyBudget: '', goals: '', channels: [], message: '' }

const validate = (v) => ({
  name: !v.name.trim() && 'Please tell us your name.',
  email: !v.email.trim() ? 'Please enter your email address.' : !isEmail(v.email) ? 'That email address does not look right.' : '',
})

const Quote = () => {
  useDocTitle('Request a Growth Quote')
  const { values, errors, sent, set, onChange, onSubmit, reset } = useDemoForm(INITIAL, validate, 'quote_demo_submit')

  const toggle = (c) => set('channels', values.channels.includes(c) ? values.channels.filter((x) => x !== c) : [...values.channels, c])

  return (
    <>
      <PageHero badge={QUOTE.badge} badgeIcon={Sparkles} title={QUOTE.title} sub={<p>{QUOTE.sub}</p>} />

      <Section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-4">
            <div className="card-sage p-7 lg:sticky lg:top-28">
              <h2 className="font-display text-2xl font-extrabold">{QUOTE.includesTitle}</h2>
              <ul className="mt-5 space-y-3.5 text-[15.5px] text-body">
                {QUOTE.includes.map((i) => (
                  <CheckItem key={i}>{i}</CheckItem>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <div className="lg:col-span-8">
            {sent ? (
              <DemoNotice title="Thanks - this is a demo form." onReset={reset} />
            ) : (
              <AnimatedSection delay={0.1}>
                <form onSubmit={onSubmit()} noValidate className="card grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2 sm:p-9">
                  <Field label="Your Name *" name="name" value={values.name} onChange={onChange} error={errors.name} autoComplete="name" placeholder="Your Name" />
                  <Field label="Email *" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" placeholder="Email" />
                  <Field label="Website / App URL" name="website" value={values.website} onChange={onChange} placeholder="Website / App URL" />
                  <Field label="Estimated Monthly Budget" name="monthlyBudget" as="select" options={QUOTE.budgets} value={values.monthlyBudget} onChange={onChange} />
                  <Field label="Primary Goal (ROAS, leads, sales)" name="goals" value={values.goals} onChange={onChange} placeholder="Primary Goal (ROAS, leads, sales)" className="sm:col-span-2" />
                  <div className="sm:col-span-2">
                    <p className="field-label">Channels of Interest</p>
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {QUOTE.channels.map((c) => (
                        <button key={c} type="button" className="chip" aria-pressed={values.channels.includes(c)} onClick={() => toggle(c)}>
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Field
                    label="Tell us about your audience, product, and current marketing"
                    name="message"
                    as="textarea"
                    value={values.message}
                    onChange={onChange}
                    placeholder="Tell us about your audience, product, and current marketing..."
                    className="sm:col-span-2"
                  />
                  <div className="sm:col-span-2">
                    <button type="submit" className="btn">
                      Request Quote
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="mt-4 text-[14px] text-body">{QUOTE.footnote}</p>
                    <DemoNote mailSubject="Growth quote" />
                  </div>
                </form>
              </AnimatedSection>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}

export default Quote

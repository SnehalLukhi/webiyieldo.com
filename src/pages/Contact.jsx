import { Clock, ExternalLink, Mail, Send, Sparkles } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { Accordion, DemoNote, DemoNotice, Field, PageHero, Section } from '../components/ui'
import { CONTACT, SITE } from '../data/content'
import useDemoForm, { isEmail } from '../utils/useDemoForm'
import useDocTitle from '../utils/useDocTitle'

const INITIAL = { name: '', email: '', phone: '', company: '', service: '', message: '' }

const validate = (v) => ({
  name: !v.name.trim() && 'Please tell us your name.',
  email: !v.email.trim() ? 'Please enter your email address.' : !isEmail(v.email) ? 'That email address does not look right.' : '',
  message: !v.message.trim() ? 'Please tell us a little about your project.' : v.message.trim().length < 10 ? 'Please add a little more detail (at least 10 characters).' : '',
})

const Contact = () => {
  useDocTitle('Contact')
  const { values, errors, sent, onChange, onSubmit, reset } = useDemoForm(INITIAL, validate, 'contact_demo_submit')

  const options = [{ value: '', label: 'Select a service' }, ...CONTACT.services.map((s) => ({ value: s, label: s }))]

  const info = [
    { icon: Mail, title: 'Email', lines: [SITE.email], note: 'Send us an email anytime', href: `mailto:${SITE.email}` },
    { icon: Clock, title: 'Business Hours', lines: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'], note: "We're here to help" },
  ]

  return (
    <>
      <PageHero badge={CONTACT.badge} badgeIcon={Sparkles} title={CONTACT.title} sub={<p>{CONTACT.sub}</p>} />

      <Section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {sent ? (
              <DemoNotice title="Thanks - this is a demo form." onReset={reset} />
            ) : (
              <AnimatedSection>
                <div className="card p-6 sm:p-9">
                  <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{CONTACT.formTitle}</h2>
                  <form onSubmit={onSubmit()} noValidate className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                    <Field label="Name *" name="name" value={values.name} onChange={onChange} error={errors.name} autoComplete="name" placeholder="Your full name" />
                    <Field label="Email *" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" placeholder="you@company.com" />
                    <Field label="Phone" name="phone" type="tel" value={values.phone} onChange={onChange} autoComplete="tel" placeholder="Your phone number" />
                    <Field label="Company" name="company" value={values.company} onChange={onChange} autoComplete="organization" placeholder="Your company name" />
                    <Field label="Service Interested In" name="service" as="select" options={options} value={values.service} onChange={onChange} className="sm:col-span-2" />
                    <Field label="Message *" name="message" as="textarea" value={values.message} onChange={onChange} error={errors.message} placeholder="Tell us about your project..." className="sm:col-span-2" />
                    <div className="sm:col-span-2">
                      <button type="submit" className="btn">
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Message
                      </button>
                      <DemoNote />
                    </div>
                  </form>
                </div>
              </AnimatedSection>
            )}
          </div>

          <div className="space-y-5 lg:col-span-5">
            <AnimatedSection delay={0.1}>
              <h2 className="font-display text-2xl font-extrabold">{CONTACT.findUs}</h2>
              <div className="card mt-4 overflow-hidden p-2">
                <div className="relative h-[240px] w-full overflow-hidden rounded-xl">
                  <iframe
                    title="Map"
                    src="https://maps.google.com/maps?ll=51.5074,-0.1278&z=15&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                  {/* General map view - no business address or marker shown. Opens Google Maps with no predefined location. */}
                  <a
                    href="https://www.google.com/maps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-jade-700 shadow-panel transition-colors hover:bg-sage-50"
                  >
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <ul className="card divide-y divide-line">
                {info.map((i) => (
                  <li key={i.title} className="flex items-start gap-4 p-5">
                    <span className="icon-tile">
                      <i.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-extrabold">{i.title}</h3>
                      <p className="text-[13.5px] text-mute">{i.note}</p>
                      {i.href ? (
                        <a href={i.href} target={i.href.startsWith('http') ? '_blank' : undefined} rel={i.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="mt-1 block break-words text-[15px] text-body hover:text-jade-800">
                          {i.lines.map((l) => (
                            <span key={l} className="block">
                              {l}
                            </span>
                          ))}
                        </a>
                      ) : (
                        <p className="mt-1 text-[15px] text-body">
                          {i.lines.map((l) => (
                            <span key={l} className="block">
                              {l}
                            </span>
                          ))}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="card-sage p-6">
                <h3 className="font-display text-lg font-extrabold">{CONTACT.quick.title}</h3>
                <p className="mt-2 text-[15px] text-body">{CONTACT.quick.body}</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.25}>
              <div className="on-dark rounded-card bg-graphite p-6">
                <h3 className="font-display text-lg font-extrabold text-paper">{CONTACT.consult.title}</h3>
                <p className="mt-2 text-[15px] text-fog">{CONTACT.consult.body}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Section>

      <Section tone="white" className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <AnimatedSection className="lg:sticky lg:top-28">
              <h2 className="h-section">{CONTACT.faqTitle}</h2>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-8">
            <AnimatedSection delay={0.1}>
              <Accordion items={CONTACT.faqs.map((f) => ({ q: f.q, a: <p className="max-w-2xl">{f.a}</p> }))} />
            </AnimatedSection>
          </div>
        </div>
      </Section>
    </>
  )
}

export default Contact

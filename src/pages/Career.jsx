import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Clock, MapPin, Sparkles, X } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import { CheckItem, DemoNote, DemoNotice, Field, PageHero, Section, SectionHead } from '../components/ui'
import { CAREER } from '../data/content'
import { track } from '../utils/tracking'
import useDemoForm, { isEmail } from '../utils/useDemoForm'
import useDocTitle from '../utils/useDocTitle'

const INITIAL = { fullName: '', email: '', phone: '', message: '' }

const validate = (v) => ({
  fullName: !v.fullName.trim() && 'Full name is required',
  email: !v.email.trim() ? 'Email is required' : !isEmail(v.email) ? 'Enter a valid email' : '',
  phone: !v.phone.trim() && 'Phone is required',
  message: !v.message.trim() && 'Message is required',
})

/** Quick-apply dialog. Front-end demo: validates, then shows an honest confirmation. */
const ApplyModal = ({ role, onClose }) => {
  const { values, errors, sent, onChange, onSubmit, reset } = useDemoForm(INITIAL, validate, 'apply_quick_demo_submit')
  const dialogRef = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector('input:not([readonly]), button')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll('button, input, textarea, select, a[href]')
        const list = [...f].filter((el) => !el.disabled)
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus?.()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-graphite/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="apply-title" className="animate-rise relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[24px] bg-white p-6 shadow-panel sm:rounded-[24px] sm:p-8">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl text-graphite hover:bg-sage">
          <X className="h-5 w-5" />
        </button>
        <h3 id="apply-title" className="pr-10 font-display text-2xl font-extrabold">
          Apply for {role}
        </h3>
        <p className="mt-1 text-[15px] text-mute">Fill in all required fields to submit your application</p>
        {sent ? (
          <div className="mt-6">
            <DemoNotice title="Thanks - this is a demo form." onReset={reset} />
            <button type="button" onClick={onClose} className="btn-ghost mt-4 w-full">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit()} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="apply-position" className="field-label">
                Position
              </label>
              <input id="apply-position" type="text" value={role} readOnly className="field-input bg-sage-50" />
            </div>
            <Field label="Full Name *" name="fullName" value={values.fullName} onChange={onChange} error={errors.fullName} autoComplete="name" placeholder="Your full name" />
            <Field label="Email *" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" placeholder="you@example.com" />
            <Field label="Phone *" name="phone" type="tel" value={values.phone} onChange={onChange} error={errors.phone} autoComplete="tel" placeholder="Your phone number" />
            <Field label="Message *" name="message" as="textarea" rows={4} value={values.message} onChange={onChange} error={errors.message} placeholder="Tell us why you're a great fit" />
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={onClose} className="btn-ghost">
                Cancel
              </button>
              <button type="submit" className="btn">
                Submit Application
              </button>
            </div>
            <DemoNote mailSubject={`Application: ${role}`} />
          </form>
        )}
      </div>
    </div>
  )
}

const Career = () => {
  useDocTitle('Career')
  const navigate = useNavigate()
  const [role, setRole] = useState('')

  const openApply = (title) => {
    track('apply_modal_open', { role: title })
    setRole(title)
  }
  const goToFullApply = (title) => {
    track('apply_full_click', { role: title })
    navigate('/career/apply', { state: { role: title } })
  }

  return (
    <>
      <PageHero badge={CAREER.badge} badgeIcon={Sparkles} title={CAREER.title} sub={<p>{CAREER.sub}</p>} />

      <Section tone="sage" className="py-20 sm:py-24">
        <div className="diag-soft absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHead title={CAREER.whyTitle} sub={CAREER.whySub} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER.benefits.map((b, i) => (
              <AnimatedSection key={b.title} delay={0.08 * i}>
                <div className="card card-hover h-full p-6">
                  <span className="icon-tile">
                    <b.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold">{b.title}</h3>
                  <p className="mt-2 text-[15px] text-body">{b.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={CAREER.openTitle} sub={CAREER.openSub} />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {CAREER.jobs.map((job, i) => (
              <AnimatedSection key={job.title} delay={0.06 * i}>
                <article className="card card-hover flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="icon-tile !h-12 !w-12">
                      <job.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-extrabold leading-tight">{job.title}</h3>
                      <p className="mt-1 font-semibold text-jade-700">{job.department}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 text-[13px] font-medium text-body">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-sage-50 px-3 py-1.5">
                      <MapPin className="h-3.5 w-3.5 text-jade-700" aria-hidden="true" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-sage-50 px-3 py-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-jade-700" aria-hidden="true" />
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-sage-50 px-3 py-1.5">
                      <Clock className="h-3.5 w-3.5 text-jade-700" aria-hidden="true" />
                      {job.experience}
                    </span>
                  </div>
                  <p className="mt-5 text-body">{job.description}</p>
                  <h4 className="mt-5 font-display text-sm font-extrabold uppercase tracking-wider text-graphite">Requirements:</h4>
                  <ul className="mt-3 space-y-2 text-[14.5px] text-body">
                    {job.requirements.map((r) => (
                      <CheckItem key={r}>{r}</CheckItem>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
                    <button type="button" onClick={() => openApply(job.title)} className="btn">
                      Quick Apply
                    </button>
                    <button type="button" onClick={() => goToFullApply(job.title)} className="btn-ghost">
                      Full Application
                    </button>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="dark" className="overflow-hidden py-20 sm:py-28">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHead title={CAREER.hiringTitle} sub={CAREER.hiringSub} />
          <ol className="relative mt-14 grid gap-5 md:grid-cols-4">
            <span className="absolute left-0 right-0 top-[22px] hidden h-px md:block" style={{ background: 'linear-gradient(to right, rgb(var(--jade-500)), rgb(var(--jade-500) / 0.15))' }} aria-hidden="true" />
            {CAREER.hiring.map((s, i) => (
              <li key={s.step} className="relative">
                <AnimatedSection delay={0.08 * i}>
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-jade-500 font-mono text-sm font-semibold text-graphite shadow-[0_0_0_6px_rgb(var(--graphite))]">{s.step}</span>
                  <div className="card-dark mt-5 p-5">
                    <h3 className="font-display text-lg font-extrabold text-paper">{s.title}</h3>
                    <p className="mt-2 text-[15px] text-fog">{s.description}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CTASection heading={CAREER.cta.heading} sub={CAREER.cta.sub} onPrimaryClick={() => track('cta_click', { location: 'career_bottom_cta' })} />

      {role && <ApplyModal role={role} onClose={() => setRole('')} />}
    </>
  )
}

export default Career

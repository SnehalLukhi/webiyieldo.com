import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Mail, MapPin } from 'lucide-react'
import Logo from '../components/Logo'
import { FOOTER, SITE } from '../data/content'
import { track } from '../utils/tracking'
import { isEmail } from '../utils/useDemoForm'

const Footer = () => {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  // Front-end demo only: nothing is stored or sent.
  const onSubscribe = (e) => {
    e.preventDefault()
    if (!isEmail(email.trim())) {
      setError(email.trim() ? 'That email address does not look right.' : 'Please enter your email address.')
      return
    }
    setError('')
    track('newsletter_demo_submit', { demo: true, location: 'footer' })
    setDone(true)
    setEmail('')
  }

  return (
    <footer className="on-dark relative bg-graphite text-paper">
      <div className="h-1 bg-gradient-to-r from-jade-700 via-jade-400 to-jade-700" aria-hidden="true" />
      <div className="grid-bg pointer-events-none absolute inset-0 top-1 opacity-40" aria-hidden="true" />

      <div className="wrap relative pt-14 sm:pt-16">
        {/* Newsletter band */}
        <div className="card-dark flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h3 className="font-display text-2xl font-extrabold text-paper">{FOOTER.newsletterTitle}</h3>
            <p className="mt-2 text-fog">{FOOTER.newsletterSub}</p>
          </div>
          <div className="w-full lg:max-w-md">
            {done ? (
              <p role="status" className="flex items-start gap-2.5 rounded-xl bg-jade-500/15 p-4 text-[14px] text-paper">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" aria-hidden="true" />
                <span>
                  Demo only: this site is a front-end demonstration, so nothing was subscribed or sent. To reach us, write to{' '}
                  <a href={`mailto:${SITE.email}`} className="font-semibold text-jade-300 underline underline-offset-2">
                    {SITE.email}
                  </a>
                  .
                </span>
              </p>
            ) : (
              <form onSubmit={onSubscribe} noValidate className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    placeholder="you@company.com"
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? 'newsletter-err' : undefined}
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/20 bg-graphite px-4 py-3 text-[15px] text-paper placeholder:text-fog focus:border-jade-400 focus:outline-none focus:ring-4 focus:ring-jade-500/25"
                  />
                  {error && (
                    <p id="newsletter-err" role="alert" className="mt-1.5 text-[13px] font-medium text-[#FDA29B]">
                      {error}
                    </p>
                  )}
                </div>
                <button type="submit" className="btn self-start sm:self-auto">
                  <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Link grid */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Webiyieldo, home" className="inline-block">
              <Logo tone="dark" size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-fog">{SITE.tagline}</p>
          </div>

          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="kicker mb-5">{FOOTER.servicesTitle}</h3>
            <ul className="space-y-3">
              {FOOTER.services.map((s) => (
                <li key={s.name}>
                  <Link to={s.to} className="text-[15px] text-paper/85 transition-colors hover:text-jade-400">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="kicker mb-5">{FOOTER.quickTitle}</h3>
            <ul className="space-y-3">
              {FOOTER.quick.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="text-[15px] text-paper/85 transition-colors hover:text-jade-400">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="kicker mb-5">{FOOTER.contactTitle}</h3>
            <ul className="space-y-4 text-[15px]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-jade-500/15 text-jade-400">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a href={`mailto:${SITE.email}`} className="break-all pt-1 text-paper/90 hover:text-jade-400">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-jade-500/15 text-jade-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <address className="pt-1 not-italic leading-snug text-paper/90">
                  {SITE.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-jade-500/15 text-jade-400">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="pt-1 leading-snug text-paper/90">
                  {SITE.hours.slice(0, 2).map((h) => (
                    <span key={h} className="block">
                      {h}
                    </span>
                  ))}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-[13.5px] text-fog sm:flex-row sm:items-center">
          <p>&copy; {year} Webiyieldo. All rights reserved.</p>
          <p>Built with ❤️ by Webiyieldo Team</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

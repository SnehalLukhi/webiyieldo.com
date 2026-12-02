import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, ChevronDown, RotateCcw } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { SITE } from '../data/content'

const VARIANTS = { primary: 'btn', dark: 'btn-dark', ghost: 'btn-ghost', light: 'btn-light' }

/** Button / link with a sliding arrow. Renders a router Link, an anchor or a button. */
export const Btn = ({ to, href, children, variant = 'primary', onClick, className = '', arrow = true, type = 'button', ...rest }) => {
  const cls = `${VARIANTS[variant] || 'btn'} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} onClick={onClick} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} onClick={onClick} className={cls} {...rest}>{inner}</a>
  return <button type={type} onClick={onClick} className={cls} {...rest}>{inner}</button>
}

/** Text link with a sliding arrow. */
export const TextLink = ({ to, href, children, className = '', onClick }) =>
  to ? (
    <Link to={to} onClick={onClick} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
    </Link>
  ) : (
    <a href={href} onClick={onClick} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
    </a>
  )

const TONES = {
  paper: '',
  white: 'border-y border-line bg-white',
  sage: 'bg-sage-50',
  dark: 'on-dark bg-graphite',
}

/** Wide band. tone: paper | white | sage | dark */
export const Section = ({ tone = 'paper', className = '', children, id }) => (
  <section id={id} className={`relative ${TONES[tone]} ${className}`}>
    {children}
  </section>
)

/** Kicker, two-part headline (second part in jade) and optional intro. */
export const SectionHead = ({ kicker, title, accent, sub, align = 'left', as: Tag = 'h2', className = '' }) => (
  <AnimatedSection className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
    {kicker && <p className="kicker mb-4">{kicker}</p>}
    <Tag className="h-section">
      {title} {accent && <span className="accent">{accent}</span>}
    </Tag>
    {sub && <p className="lede mt-5">{sub}</p>}
  </AnimatedSection>
)

/** Pill badge used at the top of heroes. */
export const Badge = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-jade-400/30 bg-jade-500/10 px-3.5 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-jade-300">
    {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : <span className="h-1.5 w-1.5 rounded-full bg-jade-400" aria-hidden="true" />}
    {children}
  </span>
)

/** Dark page opener for inner pages. */
export const PageHero = ({ badge, badgeIcon, title, accent, titleAfter, sub, children, aside }) => (
  <section className="on-dark relative overflow-hidden bg-graphite">
    <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
    <div className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-jade-500/20 blur-[100px]" aria-hidden="true" />
    <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[22rem] w-[22rem] rounded-full bg-jade-700/20 blur-[110px]" aria-hidden="true" />
    <div className={`wrap relative grid gap-12 pb-20 pt-14 sm:pb-24 sm:pt-20 ${aside ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
      <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
        <AnimatedSection>
          {badge && <Badge icon={badgeIcon}>{badge}</Badge>}
          <h1 className="h-display mt-6 text-paper">
            {title} {accent && <span className="accent">{accent}</span>} {titleAfter}
          </h1>
        </AnimatedSection>
        {sub && (
          <AnimatedSection delay={0.12}>
            <div className="lede mt-6 max-w-2xl">{sub}</div>
          </AnimatedSection>
        )}
        {children && (
          <AnimatedSection delay={0.2} className="mt-9">
            {children}
          </AnimatedSection>
        )}
      </div>
      {aside && (
        <AnimatedSection delay={0.15} direction="left" className="lg:col-span-5">
          {aside}
        </AnimatedSection>
      )}
    </div>
    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-jade-500/60 to-transparent" aria-hidden="true" />
  </section>
)

/** Check-mark list row. */
export const CheckItem = ({ children, dark = false, className = '' }) => (
  <li className={`flex items-start gap-2.5 ${className}`}>
    <CheckCircle className={`mt-[0.28em] h-[1.05em] w-[1.05em] shrink-0 ${dark ? 'text-jade-400' : 'text-jade-700'}`} aria-hidden="true" />
    <span>{children}</span>
  </li>
)

/** Accessible accordion; one panel open at a time. */
export const Accordion = ({ items, dark = false, defaultOpen = 0 }) => {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i
        const bid = `${base}-b-${i}`
        const pid = `${base}-p-${i}`
        return (
          <div key={item.q} className={`overflow-hidden ${dark ? 'card-dark' : 'card'} ${isOpen ? (dark ? 'border-jade-500/50' : 'border-jade-600/50') : ''}`}>
            <h3 className="text-base">
              <button
                type="button"
                id={bid}
                aria-expanded={isOpen}
                aria-controls={pid}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-center justify-between gap-5 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className={`font-display text-[1.05rem] font-bold leading-snug sm:text-lg ${dark ? 'text-paper' : 'text-graphite'}`}>{item.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-500 ${
                    isOpen ? 'rotate-180 bg-jade-700 text-white' : dark ? 'bg-white/10 text-paper' : 'bg-sage text-jade-800 group-hover:bg-jade-700 group-hover:text-white'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={pid} role="region" aria-labelledby={bid} data-open={isOpen} className="acc-panel">
              <div>
                <div className={`px-5 pb-6 sm:px-6 ${dark ? 'text-fog' : 'text-body'}`}>{item.a}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Labelled form control with inline error text. */
export const Field = ({ label, name, error, as = 'input', options, hint, className = '', ...rest }) => {
  const id = useId()
  const errId = `${id}-err`
  const common = {
    id,
    name,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? errId : undefined,
    className: 'field-input',
    ...rest,
  }
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {as === 'textarea' && <textarea rows={5} {...common} />}
      {as === 'select' && (
        <select {...common}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
      {as === 'input' && <input {...common} />}
      {hint && !error && <p className="mt-1.5 text-[13px] text-mute">{hint}</p>}
      {error && (
        <p id={errId} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

/** Honest confirmation shown after a client-side-only submission. */
export const DemoNotice = ({ title = 'Thanks - this is a demo form.', onReset, extra }) => (
  <div role="status" className="card-sage p-7 sm:p-9">
    <p className="kicker mb-4">Demo confirmation</p>
    <h3 className="font-display text-3xl font-extrabold">{title}</h3>
    <p className="mt-4 text-body">
      This website is a front-end demonstration, so nothing was sent to a server and no message has reached us. To get in touch for real, please write to{' '}
      <a href={`mailto:${SITE.email}`} className="font-semibold text-jade-800 underline underline-offset-4 hover:text-graphite">
        {SITE.email}
      </a>
      .
    </p>
    {extra}
    {onReset && (
      <button type="button" onClick={onReset} className="link-arrow mt-6">
        <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start again
      </button>
    )}
  </div>
)

/** Small demo-form disclaimer shown under submit buttons. */
export const DemoNote = ({ mailSubject }) => (
  <p className="mt-4 max-w-lg text-[13px] text-mute">
    This is a demonstration form: it checks your entries in the browser and sends nothing. For a real request, email{' '}
    <a href={`mailto:${SITE.email}${mailSubject ? `?subject=${encodeURIComponent(mailSubject)}` : ''}`} className="font-semibold text-jade-800 underline underline-offset-2">
      {SITE.email}
    </a>
    .
  </p>
)

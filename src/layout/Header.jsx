import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronRight, Mail, Menu, X } from 'lucide-react'
import Logo from '../components/Logo'
import { MENU_SERVICES, NAV, SITE } from '../data/content'

/**
 * Command-bar header: a slim utility strip, then a sticky bar with a
 * segmented-control navigation and an inline "Get Quote" button. "Services"
 * opens a full-width mega panel.
 */
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeTimer = useRef(null)
  const barRef = useRef(null)
  const { pathname } = useLocation()

  // Close menus whenever the route changes.
  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [pathname])

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Escape and outside click close things.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setServicesOpen(false)
      }
    }
    const onDown = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setServicesOpen(false)
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [])

  const openServices = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180)
  }

  const isActive = (href) => (href === '/' ? pathname === '/' : href === '/career/career-openings' ? pathname.startsWith('/career') : pathname.startsWith(href))

  return (
    <>
      {/* Utility strip */}
      <div className="on-dark bg-graphite">
        <div className="wrap flex h-9 items-center justify-between text-[12.5px] text-fog">
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            <Mail className="h-3.5 w-3.5 text-jade-400" aria-hidden="true" />
            <span>{SITE.email}</span>
          </a>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-jade-400" />
            </span>
            <span>Free strategy consultation available</span>
          </div>
        </div>
      </div>

      <header ref={barRef} className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <Link to="/" aria-label="Webiyieldo, home" className="shrink-0">
            <Logo className="h-7 sm:h-8" />
          </Link>

          {/* Desktop segmented nav */}
          <nav aria-label="Primary" className="hidden items-center gap-1 rounded-xl border border-line bg-sage-50 p-1 md:flex">
            {NAV.map((item) =>
              item.name === 'Services' ? (
                <div key={item.name} onMouseEnter={openServices} onMouseLeave={scheduleClose}>
                  <button
                    type="button"
                    className="seg-item inline-flex items-center gap-1.5"
                    data-active={isActive('/service') || servicesOpen}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    aria-controls="mega-services"
                    onClick={openServices}
                  >
                    Services
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <Link key={item.name} to={item.href} className="seg-item" data-active={isActive(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
                  {item.name}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/quote" className="btn !px-5 !py-3 hidden sm:inline-flex">
              Get Quote
              <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-graphite md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Services mega panel (desktop) */}
        {servicesOpen && (
          <div
            id="mega-services"
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-panel md:block"
            onMouseEnter={openServices}
            onMouseLeave={scheduleClose}
          >
            <div className="wrap animate-rise grid gap-6 py-7 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="kicker mb-4">Services</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {MENU_SERVICES.map((s) => (
                    <li key={s.to}>
                      <Link to={s.to} onClick={() => setServicesOpen(false)} className="card card-hover group flex h-full items-start gap-4 p-4">
                        <span className="icon-tile">
                          <s.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2 font-display font-bold text-graphite">
                            {s.label}
                            <ChevronRight className="h-4 w-4 text-jade-700 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                          <span className="mt-1 block text-[13.5px] leading-snug text-mute">{s.blurb}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="on-dark relative flex flex-col justify-between overflow-hidden rounded-card bg-graphite p-6 lg:col-span-4">
                <div className="grid-bg absolute inset-0" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-jade-500/30 blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <p className="kicker mb-3">Free strategy consultation available</p>
                  <p className="font-display text-xl font-bold leading-snug text-paper">Complete Growth Engine</p>
                </div>
                <div className="relative mt-6 flex flex-wrap items-center gap-3">
                  <Link to="/service" onClick={() => setServicesOpen(false)} className="btn !px-5 !py-3">
                    All services
                    <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/quote" onClick={() => setServicesOpen(false)} className="link-arrow">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100vh-68px)] overflow-y-auto border-b border-line bg-paper shadow-panel md:hidden">
            <nav aria-label="Mobile" className="wrap animate-rise space-y-1 py-5">
              {NAV.map((item) =>
                item.name === 'Services' ? (
                  <div key={item.name} className="rounded-xl bg-sage-50 p-2">
                    <Link to="/service" className="block rounded-lg px-3 py-3 font-display text-lg font-bold text-graphite">
                      Services
                    </Link>
                    <div className="grid gap-1 pb-1">
                      {MENU_SERVICES.map((s) => (
                        <Link key={s.to} to={s.to} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-body hover:bg-white">
                          <s.icon className="h-4 w-4 text-jade-700" aria-hidden="true" />
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block rounded-xl px-4 py-3 font-display text-lg font-bold ${isActive(item.href) ? 'bg-graphite text-white' : 'text-graphite hover:bg-white'}`}
                  >
                    {item.name}
                  </Link>
                )
              )}
              <div className="pt-3">
                <Link to="/quote" className="btn w-full">
                  Get Quote
                  <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}

export default Header

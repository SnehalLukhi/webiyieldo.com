/**
 * Webiyieldo mark + wordmark, drawn inline so the wordmark uses the site's
 * display typeface. The mark is a "W" built from stacked layers: a bright top
 * layer ending in a node, and a faded echo beneath it (the yield stack).
 * tone="light" for light backgrounds, tone="dark" for graphite backgrounds.
 */
export const LogoMark = ({ tone = 'light', className = 'h-9 w-9' }) => {
  const dark = tone === 'dark'
  const tile = dark ? '#10B981' : '#16181D'
  const stroke = dark ? '#16181D' : '#34D399'
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Webiyieldo mark">
      <rect width="48" height="48" rx="12" fill={tile} />
      <path d="M11 24 L18 40 L24 29 L30 40 L37 24" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M11 12 L18 28 L24 17 L30 28 L37 12" fill="none" stroke={stroke} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="37" cy="12" r="3.4" fill={stroke} />
    </svg>
  )
}

const Logo = ({ tone = 'light', size = 'md', className = '' }) => {
  const dark = tone === 'dark'
  const sizes = {
    md: { mark: 'h-9 w-9', text: 'text-[1.4rem]' },
    lg: { mark: 'h-12 w-12', text: 'text-[1.85rem]' },
  }
  const s = sizes[size] || sizes.md
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className={`${s.mark} shrink-0`} />
      <span className={`font-display font-extrabold leading-none tracking-[-0.03em] ${s.text} ${dark ? 'text-paper' : 'text-graphite'}`}>
        Webi<span className={dark ? 'text-jade-400' : 'text-jade-700'}>yield</span>o
      </span>
    </span>
  )
}

export default Logo

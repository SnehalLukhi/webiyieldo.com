import { useState } from 'react'

/**
 * Image with graceful fallbacks: primary src, then an optional fallback src,
 * then a graphite placeholder tile showing `placeholder` (an icon or initial).
 */
const SmartImage = ({ src, fallback, alt, className = '', imgClassName = 'h-full w-full object-cover', placeholder = null, eager = false }) => {
  const [stage, setStage] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const current = stage === 0 ? src : stage === 1 ? fallback : null

  const next = () => {
    setLoaded(false)
    setStage((s) => (s === 0 && fallback ? 1 : 2))
  }

  if (!current) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`on-dark relative flex items-center justify-center overflow-hidden bg-graphite-800 ${className}`}
      >
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-jade-500/25 blur-3xl" aria-hidden="true" />
        <div className="relative text-jade-400">{placeholder}</div>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-graphite-800 ${className}`}>
      <img
        key={current}
        src={current}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={next}
        className={`${imgClassName} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

export default SmartImage

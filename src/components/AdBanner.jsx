import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkle } from 'lucide-react'
import SmartImage from './SmartImage'

/** Wide banner linking to the offer page. Image has a graphite scrim for legibility. */
const AdBanner = ({ title = 'Sponsored', image, href = '/offer', label = 'Learn More', onClick }) => (
  <div className="group relative isolate overflow-hidden rounded-card border border-graphite/10 bg-graphite shadow-panel">
    {image && (
      <Link to={href} onClick={onClick} tabIndex={-1} aria-hidden="true" className="absolute inset-0 -z-10 block">
        <SmartImage src={image} alt="" className="h-full w-full" imgClassName="h-full w-full object-cover opacity-60 transition-transform duration-[1200ms] group-hover:scale-105" />
      </Link>
    )}
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/30" aria-hidden="true" />
    <div className="on-dark flex flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-9">
      <div>
        <div className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-jade-400">
          <Sparkle className="h-4 w-4" aria-hidden="true" /> {title}
        </div>
        <div className="mt-2 font-display text-xl font-bold text-paper sm:text-2xl">Ad space — 300x250</div>
      </div>
      <Link to={href} onClick={onClick} className="btn self-start sm:self-auto">
        {label}
        <ArrowUpRight className="arrow h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </div>
)

export default AdBanner

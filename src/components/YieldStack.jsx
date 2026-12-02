import { motion, useReducedMotion } from 'framer-motion'
import { Search, Share2, BarChart3, DollarSign } from 'lucide-react'

/**
 * Hero illustration: a stack of four translucent layers, one per service,
 * climbing a dotted ladder. Purely graphic: the bars carry no data.
 */
const LAYERS = [
  { label: 'Monetisation Solutions', icon: DollarSign, bar: 'w-[88%]', top: 0, hot: true },
  { label: 'Digital Marketing', icon: BarChart3, bar: 'w-[70%]', top: 92 },
  { label: 'Social Media Marketing', icon: Share2, bar: 'w-[54%]', top: 184 },
  { label: 'Search Arbitrage', icon: Search, bar: 'w-[38%]', top: 276 },
]

const YieldStack = () => {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div
        className="relative h-[388px]"
        role="img"
        aria-label="Illustration: four stacked layers for Monetisation, Digital Marketing, Social Media Marketing and Search Arbitrage, rising like a ladder"
      >
        {/* ladder rail */}
        <div className="absolute bottom-6 left-[9px] top-8 w-px border-l border-dashed border-jade-400/50" aria-hidden="true" />
        {LAYERS.map((l, i) => (
          <motion.div
            key={l.label}
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 + (LAYERS.length - 1 - i) * 0.14, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -6, scale: 1.02 }}
            style={{ top: l.top, left: 22 + (i % 2) * 10, right: 0 + (i % 2 === 0 ? 0 : 10), zIndex: 10 - i }}
            className={`absolute flex h-[104px] items-center gap-4 rounded-card border px-5 backdrop-blur-md ${
              l.hot
                ? 'border-jade-400/60 bg-jade-500/20 shadow-[0_20px_50px_-20px_rgba(16,185,129,0.6)]'
                : 'border-white/15 bg-white/[0.07] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]'
            }`}
          >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${l.hot ? 'bg-jade-500 text-graphite' : 'bg-white/10 text-jade-400'}`}>
              <l.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-[15px] font-bold text-paper">{l.label}</span>
              <span className="mt-2.5 block h-2 w-full overflow-hidden rounded-full bg-white/10">
                <span className={`block h-full rounded-full ${l.hot ? 'bg-jade-400' : 'bg-jade-500/70'} ${l.bar}`} />
              </span>
            </span>
          </motion.div>
        ))}
        {/* ladder nodes */}
        {[40, 132, 224, 316].map((t) => (
          <span key={t} className="absolute left-[4px] h-[11px] w-[11px] rounded-full border-2 border-jade-400 bg-graphite" style={{ top: t + 40 }} aria-hidden="true" />
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-fog">Illustration, not data</p>
    </div>
  )
}

export default YieldStack

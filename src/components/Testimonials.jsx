import { Star, Quote } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { TESTIMONIALS_HEAD } from '../data/content'

/** Masonry-style testimonial wall on a graphite band. */
const Testimonials = ({ items = [] }) => {
  if (!items.length) return null
  return (
    <section className="on-dark relative overflow-hidden bg-graphite py-20 sm:py-28">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-jade-500/15 blur-[100px]" aria-hidden="true" />
      <div className="wrap relative">
        <AnimatedSection className="max-w-2xl">
          <p className="kicker mb-4">{TESTIMONIALS_HEAD.kicker}</p>
          <h2 className="h-section text-paper">{TESTIMONIALS_HEAD.title}</h2>
        </AnimatedSection>
        <div className="mt-12 gap-5 md:columns-2 lg:columns-3">
          {items.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1} className="mb-5 break-inside-avoid">
              <figure className="card-dark card-hover p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-jade-400" aria-hidden="true" />
                  <div className="flex gap-0.5" role="img" aria-label={`${t.rating || 5} out of 5 stars`}>
                    {[...Array(t.rating || 5)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-jade-400 text-jade-400" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-5 text-[1.02rem] leading-relaxed text-paper">&ldquo;{t.content}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-jade-500 font-display text-lg font-extrabold text-graphite" aria-hidden="true">
                    {(t.name || '?').charAt(0)}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-paper">{t.name}</span>
                    <span className="block text-sm text-fog">
                      {t.role}
                      {t.company ? `, ${t.company}` : ''}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

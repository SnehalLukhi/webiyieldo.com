import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * Quiet fade-and-slide reveal. Content is always visible when the user
 * prefers reduced motion.
 */
const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 22,
  duration = 0.8,
  as = 'div',
}) => {
  const reduce = useReducedMotion()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
  const Tag = motion[as] || motion.div

  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
      x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration, delay, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <Tag ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={variants} className={className}>
      {children}
    </Tag>
  )
}

export default AnimatedSection

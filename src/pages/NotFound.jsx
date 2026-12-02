import AnimatedSection from '../components/AnimatedSection'
import { Btn } from '../components/ui'
import useDocTitle from '../utils/useDocTitle'

const NotFound = () => {
  useDocTitle('404 Page Not Found')

  return (
    <section className="on-dark relative overflow-hidden bg-graphite py-24 sm:py-36">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-jade-500/25 blur-[100px]" aria-hidden="true" />
      <div className="wrap relative">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[7rem] font-semibold leading-none text-jade-400 sm:text-[10rem]" aria-hidden="true">
            404
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-paper sm:text-5xl">404 Page Not Found</h1>
          <div className="mt-9 flex justify-center">
            <Btn to="/">Back to Home</Btn>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default NotFound

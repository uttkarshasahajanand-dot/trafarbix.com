import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from './AnimatedSection'

export default function CTASection({
  heading = 'Ready to see where your gap stands?',
  sub = 'Ask for a free growth audit. We look at your traffic, tracking and monetisation and tell you honestly what we would test first.',
  primary = { to: '/offer', label: 'Free Growth Audit' },
  secondary = { to: '/service', label: 'See Services' },
}) {
  return (
    <section className="rounded-xl bg-brand-600 py-12 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="mb-3 text-3xl font-bold">{heading}</h2>
        <p className="mx-auto mb-6 max-w-3xl text-brand-100">{sub}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link to={primary.to} className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-brand-700 transition duration-300 hover:bg-gray-100">
            {primary.label}
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Link>
          {secondary && (
            <Link to={secondary.to} className="rounded-full border-2 border-white px-8 py-3 font-bold text-white transition duration-300 hover:bg-white hover:text-brand-700">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

/** Bottom-of-page CTA inside the max-w-6xl container used on the home page. */
export function CTAWrap(props) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <AnimatedSection>
        <CTASection {...props} />
      </AnimatedSection>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import PageHeader from './PageHeader'
import DemoForm from './DemoForm'
import AnimatedSection from './AnimatedSection'
import { services } from '../content/services'
import { useDocTitle } from '../hooks/useDocTitle'

const quoteLinks = [
  { to: '/searcharbitragesquote', label: 'Search arbitrage' },
  { to: '/socialmediamarketingquote', label: 'Social media marketing' },
  { to: '/monetisationquote', label: 'Monetisation' },
  { to: '/quote', label: 'General or digital marketing' },
]

export default function QuotePage({ title, accent, eyebrow, intro, fields, includes, slug }) {
  useDocTitle(`${title} ${accent}`)
  const svc = services.find((s) => s.slug === slug)
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} accent={accent} size="md">
        {intro}
      </PageHeader>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-4">
            <AnimatedSection>
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="mb-4 text-2xl font-bold text-gray-900">What happens next</h2>
                <ul className="space-y-3">
                  {includes.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
                {svc && (
                  <Link to={`/service/${svc.slug}`} className="mt-5 inline-block font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                    Read about {svc.title}
                  </Link>
                )}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <nav aria-label="Other quote forms" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-xl font-bold text-gray-900">Other quote forms</h2>
                <ul className="space-y-2">
                  {quoteLinks.map((q) => (
                    <li key={q.to}>
                      <Link to={q.to} className="text-gray-700 transition hover:text-brand-600 hover:underline">{q.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </AnimatedSection>
          </aside>
          <AnimatedSection className="lg:col-span-8" delay={0.1}>
            <DemoForm
              formLabel={`${title} ${accent} form`}
              fields={fields}
              submitLabel="Request quote"
              successTitle="Quote request looks good"
              successBody="Nothing has been submitted and no quote will follow from this demo. On a live site, the team would review your details and reply by email."
            />
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}

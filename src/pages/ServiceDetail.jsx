import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import { CardBlock } from '../components/blocks'
import { CTAWrap } from '../components/CTASection'
import { O } from '../content/original'
import { useDocTitle } from '../hooks/useDocTitle'
import NotFound from './NotFound'

const introImages = {
  'search-arbitrage': { src: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop', alt: 'Search arbitrage analytics' },
  monetisation: { src: 'https://images.unsplash.com/photo-1558522195-e1201b090344?q=80&w=1200&auto=format&fit=crop', alt: 'Monetisation dashboard' },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const d = O.detail[slug]
  useDocTitle(d ? d.title : 'Service not found')
  if (!d) return <NotFound />
  const img = introImages[slug]

  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={d.badge} title={d.title}>
        {d.lead}
      </PageHeader>

      {d.intro && (
        <section className="bg-white py-16">
          <div className={`mx-auto gap-10 px-6 ${img ? 'grid max-w-7xl items-center md:grid-cols-2' : 'max-w-4xl'}`}>
            <AnimatedSection>
              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                {d.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {d.start && (
                <div className="mt-8">
                  <Link to={d.start.to} className="inline-flex items-center rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 font-bold text-white shadow-lg transition duration-300 hover:from-brand-600 hover:to-brand-700 hover:shadow-xl">
                    {d.start.label} <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </AnimatedSection>
            {img && (
              <AnimatedSection delay={0.2} direction="left">
                <img src={img.src} alt={img.alt} width="1200" height="800" loading="lazy" className="h-80 w-full rounded-2xl object-cover shadow-lg" />
              </AnimatedSection>
            )}
          </div>
        </section>
      )}

      {d.blocks.map((b, i) => (
        <CardBlock key={`${b.heading}-${i}`} block={b} alt={i % 2 === 0} />
      ))}

      {d.cta && (
        <CTAWrap heading={d.cta.title} sub={d.cta.text} primary={{ to: d.cta.to, label: d.cta.label }} secondary={null} />
      )}
    </div>
  )
}

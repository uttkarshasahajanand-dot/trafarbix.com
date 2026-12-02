import { Link } from 'react-router-dom'
import { CheckCircle, Clock, MessageCircle, Shield } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { CTAWrap } from '../components/CTASection'
import { AdBanner, StatTiles } from '../components/blocks'
import { O } from '../content/original'
import { useDocTitle } from '../hooks/useDocTitle'

const split = (t, n) => {
  const w = t.split(' ')
  return [w.slice(0, n).join(' '), w.slice(n).join(' ')]
}
const whyIcons = [Clock, MessageCircle, Shield]

export default function Services() {
  const s = O.services
  useDocTitle('Services')
  const [tA, tB] = split(s.title, 1)
  const [eA, eB] = split(s.engineTitle, 1)
  const [pA, pB] = split(s.processTitle, 1)
  const [wA, wB] = split(s.whyTitle, 2)
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={s.badge} title={tA} accent={tB}>
        {s.lead}
      </PageHeader>

      {/* Complete Growth Engine */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={eA} accent={eB} subtitle={s.engineLead} />
          </AnimatedSection>
          <AdBanner ad={s.ad} />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {s.cards.map((c, i) => (
              <AnimatedSection key={c.title} delay={0.1 + (i % 3) * 0.08}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img src={c.image} alt={c.title} width="400" height="300" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-3 text-center text-xl font-bold text-gray-900">{c.title}</h3>
                    <p className="mb-6 text-center leading-relaxed text-gray-600">{c.description}</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {c.features.map((f) => (
                        <li key={f} className="flex items-center">
                          <CheckCircle className="mr-3 h-4 w-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-center text-lg font-bold text-brand-600">{c.price}</p>
                    <div className="mt-auto border-t border-gray-100 pt-4">
                      <Link to={c.link} className="mt-2 block w-full rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 text-center font-semibold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700">
                        {s.learn}
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={pA} accent={pB} subtitle={s.processLead} />
          </AnimatedSection>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {s.process.map((p, i) => (
              <AnimatedSection key={p.step} delay={0.1 + (i % 3) * 0.08}>
                <li className="group h-full list-none rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-all duration-300 hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-lg font-bold text-white transition-transform duration-300 group-hover:scale-110">{p.step}</div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{p.title}</h3>
                  <p className="leading-relaxed text-gray-600">{p.description}</p>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading dark title={wA} accent={wB} subtitle={s.whyLead} />
          </AnimatedSection>
          <div className="mb-12">
            <StatTiles dark cols="md:grid-cols-3" items={s.whyStats.map(([value, label]) => ({ value, label }))} />
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {s.whyItems.map((w, i) => {
              const Icon = whyIcons[i]
              return (
                <AnimatedSection key={w.title} delay={0.1 + i * 0.1}>
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-500/20">
                      <Icon className="h-8 w-8 text-brand-400" aria-hidden="true" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-white">{w.title}</h3>
                    <p className="text-gray-300">{w.desc}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      <CTAWrap heading={O.cta.title} sub={O.cta.text} primary={{ to: '/contact', label: 'Get Free Growth Audit' }} secondary={{ to: '/quote', label: 'Get Custom Quote' }} />
    </div>
  )
}

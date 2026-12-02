import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import Accordion from '../components/Accordion'
import { PrimaryButton } from '../components/buttons'
import { offer, offerFaqs } from '../content/extra'
import { useDocTitle } from '../hooks/useDocTitle'

export default function Offer() {
  useDocTitle(offer.title)
  const words = offer.title.split(' ')
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={null} title={words.slice(0, 2).join(' ')} accent={words.slice(2).join(' ')} size="md">
        {offer.lead}
      </PageHeader>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:grid-cols-2">
          <AnimatedSection direction="right">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">{offer.whatTitle}</h2>
            <ul className="space-y-3">
              {offer.bullets.map((b) => (
                <li key={b} className="flex items-start text-gray-700">
                  <CheckCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrimaryButton to="/contact">{offer.cta}</PrimaryButton>
            </div>
          </AnimatedSection>
          <AnimatedSection direction="left" delay={0.1}>
            <img src={offer.image} alt={offer.imageAlt} width="1200" height="700" loading="lazy" className="w-full rounded-2xl object-cover shadow-lg" />
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={offer.plansTitle} className="mb-12" />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-3">
            {offer.tiers.map((t, i) => (
              <AnimatedSection key={t.name} delay={0.1 + i * 0.1}>
                <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <h3 className="mb-1 text-2xl font-bold text-gray-900">{t.name}</h3>
                  <p className="mb-6 text-4xl font-extrabold text-brand-600">{t.price}</p>
                  <ul className="mb-8 space-y-3 text-left text-gray-700">
                    {t.items.map((it) => (
                      <li key={it} className="flex items-start">
                        <CheckCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="mt-auto inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 font-bold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700">
                    Choose {t.name} <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <SectionHeading title={offer.faqTitle} className="mb-12" />
          </AnimatedSection>
          <AnimatedSection>
            <Accordion items={offerFaqs} idPrefix="offer-faq" />
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

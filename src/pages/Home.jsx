import { Check, CheckCircle, Award, Clock, MessageCircle, Search, Brain, Zap, TrendingUp, Target, MousePointer, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocTitle } from '../hooks/useDocTitle'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import HeroIllustration from '../components/HeroIllustration'
import { CTAWrap } from '../components/CTASection'
import { PrimaryButton, OutlineButton } from '../components/buttons'
import { AdBanner, StatTiles, TestimonialCards } from '../components/blocks'
import { O } from '../content/original'
import { hero, process as homeProcess, whyUs } from '../content/extra'

const whyIcons = [Award, Clock, MessageCircle]
const processIcons = [Search, Brain, Zap, TrendingUp]
const engineIcons = [Target, Search, MousePointer, DollarSign]

// Two-tone headings: the first n words plain, the rest in the brand accent.
const split = (t, n = 1) => {
  const w = t.split(' ')
  return [w.slice(0, n).join(' '), w.slice(n).join(' ')]
}

export default function Home() {
  const h = O.home
  useDocTitle('Digital marketing and revenue growth')
  const [gT, gA] = split(h.growth.title)
  const [wT, wA] = split(h.why.title, 2)
  const [pT, pA] = split(h.process.title)
  const [eT, eA] = split(h.engineHead.title)
  const [sT, sA] = split(h.stories.title)
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900 py-20">
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.1}>
              <div className="mb-6 inline-block rounded-full border border-brand-500/30 bg-brand-500/20 px-4 py-2 text-sm font-semibold text-white">{h.badge}</div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h1 className="mb-6 text-5xl font-extrabold leading-tight text-white md:text-7xl">
                {hero.pre}{' '}
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">{hero.accent}</span>{' '}
                {hero.post}
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <p className="mb-8 max-w-2xl text-xl leading-relaxed text-gray-300 md:text-2xl">{hero.body}</p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <div className="mb-8 flex flex-col gap-4 sm:flex-row">
                <PrimaryButton to="/contact">{hero.primary}</PrimaryButton>
                <OutlineButton to="/service">{hero.secondary}</OutlineButton>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400">
                {h.trust.map((t) => (
                  <li key={t} className="flex items-center text-sm">
                    <Check className="mr-2 h-5 w-5 text-brand-400" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.3} direction="left">
              <HeroIllustration />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Complete Growth Engine */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={gT} accent={gA} subtitle={h.growth.lead} />
          </AnimatedSection>
          <AdBanner ad={h.growth.ad} />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {h.growth.cards.map((s, i) => (
              <AnimatedSection key={s.title} delay={0.1 + (i % 3) * 0.08}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img src={s.image} alt={s.title} width="400" height="300" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-3 text-center text-xl font-bold text-gray-900">{s.title}</h3>
                    <p className="mb-6 text-center leading-relaxed text-gray-600">{s.description}</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center">
                          <CheckCircle className="mr-3 h-4 w-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto border-t border-gray-100 pt-4">
                      <Link to={s.link} className="mt-2 block w-full rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 text-center font-semibold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700">
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={wT} accent={wA} subtitle={h.why.lead} />
          </AnimatedSection>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {whyUs.map((item, i) => {
              const Icon = whyIcons[i]
              return (
                <AnimatedSection key={item.title} delay={0.1 + i * 0.1}>
                  <div className="group text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-10 w-10 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="mb-4 text-2xl font-bold text-gray-900">{item.title}</h3>
                    <p className="leading-relaxed text-gray-600">{item.text}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading dark title={pT} accent={pA} subtitle={h.process.lead} />
          </AnimatedSection>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {homeProcess.map((step, i) => {
              const Icon = processIcons[i]
              return (
                <AnimatedSection key={step.n} delay={0.1 + i * 0.08}>
                  <li className="group list-none text-center">
                    <div className="relative mb-6">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-500/20 transition-colors duration-300 group-hover:bg-brand-500/30">
                        <Icon className="h-8 w-8 text-brand-400" aria-hidden="true" />
                      </div>
                      <div className="absolute -top-2 left-1/2 ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-500">
                        <span className="text-sm font-bold text-white">{step.n}</span>
                      </div>
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-white">{step.title}</h3>
                    <p className="leading-relaxed text-gray-300">{step.text}</p>
                  </li>
                </AnimatedSection>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Complete Revenue Engine */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={eT} accent={eA} subtitle={h.engineHead.lead} />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {h.engine.map((e, i) => {
              const Icon = engineIcons[i]
              return (
                <AnimatedSection key={e.title} delay={0.1 + i * 0.08}>
                  <div className="group h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-all duration-300 hover:shadow-lg">
                    <div className="mb-4 flex justify-center">
                      <Icon className="h-8 w-8 text-brand-500" aria-hidden="true" />
                    </div>
                    <h3 className="mb-3 text-center text-lg font-bold text-brand-600">{e.title}</h3>
                    <p className="text-center leading-relaxed text-gray-700">{e.description}</p>
                    <div className="mt-4 h-32 overflow-hidden rounded-lg bg-gray-200">
                      <img src={e.image} alt={e.title} width="300" height="200" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="bg-gradient-to-br from-brand-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={sT} accent={sA} subtitle={h.stories.lead} />
          </AnimatedSection>
          <TestimonialCards items={h.testimonials} />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <StatTiles dark items={h.stats.map((s) => ({ value: s.number, label: s.label }))} />
        </div>
      </section>

      <CTAWrap heading={O.cta.title} sub={O.cta.text} primary={{ to: '/contact', label: O.cta.primary }} secondary={{ to: '/service', label: O.cta.secondary }} />
    </div>
  )
}

import { Target, Eye, TrendingUp, DollarSign, Shield, Brain, Zap, Heart, CheckCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { CTAWrap } from '../components/CTASection'
import { AdBanner, StatTiles, TestimonialCards } from '../components/blocks'
import { O } from '../content/original'
import { aboutCta, aboutAd } from '../content/extra'
import { useDocTitle } from '../hooks/useDocTitle'

const valueIcons = [Target, Brain, Zap, Shield]
const areaIcons = [TrendingUp, Eye, Heart]
const achIcons = [DollarSign, TrendingUp, Target, CheckCircle]

const split = (t, n) => {
  const w = t.split(' ')
  return [w.slice(0, n).join(' '), w.slice(n).join(' ')]
}

export default function About() {
  const a = O.about
  useDocTitle('About')
  const [tA, tB] = split(a.title, 1)
  const [wA, wB] = split(a.whoTitle, 2)
  const [vA, vB] = split(a.valuesTitle, 2)
  const [mA, mB] = split(a.teamTitle, 2)
  const [aA, aB] = split(a.achievementsTitle, 1)
  const [cA, cB] = split(a.testimonialsTitle, 1)
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={a.badge} title={tA} accent={tB}>
        {a.lead}
      </PageHeader>

      {/* Who we are */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <AnimatedSection direction="right">
              <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
                {wA} <span className="text-brand-600">{wB}</span>
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                <p>{a.who1}</p>
                <p>{a.who2}</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {a.stats.map(([value, label]) => (
                  <div key={label} className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm">
                    <p className="text-2xl font-extrabold text-brand-600">{value}</p>
                    <p className="text-sm text-gray-600">{label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.1}>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <img src={aboutCta.imageSrc} alt={aboutCta.image} width="600" height="400" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center rounded-xl bg-white p-4 shadow-lg">
                    <TrendingUp className="mr-3 h-8 w-8 text-brand-500" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-gray-900">{a.roas.value}</p>
                      <p className="text-sm text-gray-600">{a.roas.label}</p>
                    </div>
                  </div>
                  <div className="flex items-center rounded-xl bg-white p-4 shadow-lg">
                    <DollarSign className="mr-3 h-8 w-8 text-brand-500" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-gray-900">{a.revenue.value}</p>
                      <p className="text-sm text-gray-600">{a.revenue.label}</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={vA} accent={vB} subtitle={a.valuesLead} />
          </AnimatedSection>
          <AdBanner ad={aboutAd} />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => {
              const Icon = valueIcons[i]
              return (
                <AnimatedSection key={v.title} delay={0.1 + i * 0.08}>
                  <div className="group h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-8 w-8 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-gray-900">{v.title}</h3>
                    <p className="leading-relaxed text-gray-600">{v.description}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 py-20 text-white">
        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          {[[a.mission, Target], [a.vision, Eye]].map(([m, Icon], i) => (
            <AnimatedSection key={m.title} delay={0.1 + i * 0.15}>
              <div className="h-full rounded-2xl bg-white/10 p-8 text-center">
                <Icon className="mx-auto mb-6 h-12 w-12 text-brand-200" aria-hidden="true" />
                <h2 className="mb-4 text-3xl font-bold">{m.title}</h2>
                <p className="text-lg leading-relaxed text-brand-50">
                  {m.pre} <span className="font-bold text-white">{m.em}</span>{m.post.startsWith(',') ? '' : ' '}{m.post}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={mA} accent={mB} subtitle={a.teamLead} />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-3">
            {a.team.map((m, i) => (
              <AnimatedSection key={m.name} delay={0.1 + i * 0.1}>
                <div className="h-full rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:shadow-xl">
                  <img src={m.image} alt={m.name} width="96" height="96" loading="lazy" className="mx-auto mb-4 h-24 w-24 rounded-full object-cover" />
                  <h3 className="text-xl font-bold text-gray-900">{m.name}</h3>
                  <p className="font-semibold text-brand-600">{m.role}</p>
                  <p className="mb-3 text-sm text-gray-500">{m.expertise}</p>
                  <p className="leading-relaxed text-gray-600">{m.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {a.areas.map((x, i) => {
              const Icon = areaIcons[i]
              return (
                <AnimatedSection key={x.title} delay={0.1 + i * 0.1}>
                  <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50">
                      <Icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-gray-900">{x.title}</h3>
                    <p className="leading-relaxed text-gray-600">{x.desc}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading dark title={aA} accent={aB} subtitle={a.achievementsLead} />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {a.achievements.map((x, i) => {
              const Icon = achIcons[i]
              return (
                <AnimatedSection key={x.title} delay={0.1 + i * 0.08}>
                  <div className="h-full rounded-2xl bg-white/5 p-6 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/20">
                      <Icon className="h-7 w-7 text-brand-400" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">{x.title}</h3>
                    <p className="leading-relaxed text-gray-300">{x.description}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={cA} accent={cB} className="mb-12" />
          </AnimatedSection>
          <TestimonialCards items={a.testimonials} />
        </div>
      </section>

      <CTAWrap heading={aboutCta.heading} sub={O.cta.text} primary={{ to: '/contact', label: O.cta.primary }} secondary={{ to: '/service', label: O.cta.secondary }} />
    </div>
  )
}

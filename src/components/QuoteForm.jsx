import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight } from 'lucide-react'
import PageHeader from './PageHeader'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'
import DemoForm from './DemoForm'
import { BulletList, StatTiles, TitledCards } from './blocks'
import { O } from '../content/original'
import { useDocTitle } from '../hooks/useDocTitle'

const pages = { search: O.quoteSearch, social: O.quoteSocial, monetisation: O.quoteMonetisation }

const strip = (t) => t.replace(/\s*\*$/, '')
const split = (t, n = 1) => {
  const w = t.split(' ')
  return [w.slice(0, w.length - n).join(' '), w.slice(w.length - n).join(' ')]
}

// Admontra's general quote form has placeholders only (no visible labels), so labels stay screen-reader only.
function generalFields() {
  const g = O.quoteGeneral
  return [
    { name: 'name', label: g.namePh, placeholder: g.namePh, type: 'text', required: true, hideLabel: true, exact: true, autoComplete: 'name' },
    { name: 'email', label: g.emailPh, placeholder: g.emailPh, type: 'email', required: true, hideLabel: true, exact: true, autoComplete: 'email' },
    { name: 'website', label: g.websitePh, placeholder: g.websitePh, type: 'text', wide: true, hideLabel: true, exact: true },
    { name: 'budget', label: g.budgetLabel, placeholder: g.budgetLabel, type: 'select', options: g.budgetOptions, hideLabel: true, exact: true },
    { name: 'goal', label: g.goalPh, placeholder: g.goalPh, type: 'text', hideLabel: true, exact: true },
    { name: 'channels', label: g.channelsLabel, type: 'checkboxes', options: g.channels, exact: true },
    { name: 'message', label: g.messagePh, placeholder: g.messagePh, type: 'textarea', rows: 5, hideLabel: true, exact: true },
  ]
}

function platformFields(list) {
  return list.map((f) => ({
    name: f.name,
    label: strip(f.label),
    type: f.select ? 'select' : f.checks ? 'checkboxes' : f.textarea ? 'textarea' : f.type || 'text',
    placeholder: f.select || f.placeholder,
    options: f.options || f.checks,
    required: !!f.required,
    exact: true,
    rows: 5,
    maxLength: f.textarea ? 2000 : undefined,
    autoComplete: f.name === 'name' ? 'name' : f.name === 'email' ? 'email' : undefined,
  }))
}

function General() {
  const g = O.quoteGeneral
  useDocTitle(g.title)
  const [a, b] = split(g.title, 1)
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={null} title={a} accent={b} size="md">
        {g.lead}
      </PageHeader>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-5">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">{g.includesTitle}</h2>
            <ul className="space-y-3 text-gray-700">
              {g.includes.map((i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </AnimatedSection>
          <AnimatedSection className="lg:col-span-7" delay={0.1}>
            <DemoForm
              formLabel={g.title}
              fields={generalFields()}
              submitLabel={g.submit}
              note={<p>{g.note}</p>}
              successTitle="Quote request looks good"
              successBody="Nothing has been submitted. On a live site, the team would review your request and reply by email."
            />
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

function Platform({ cfg, id }) {
  useDocTitle(cfg.title)
  const [a, b] = split(cfg.title, 2)
  const [pA, pB] = split(cfg.partnersTitle, 1)
  const [fA, fB] = cfg.frameworkTitle ? split(cfg.frameworkTitle, 1) : []
  const [wA, wB] = split(cfg.whyTitle, 1)
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={cfg.badge} title={a} accent={b} size="md">
        {cfg.lead}
      </PageHeader>

      {/* Partners / platforms */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={pA} accent={pB} subtitle={cfg.partnersLead} className="mb-12" />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cfg.partners.map((p, i) => (
              <AnimatedSection key={p.name} delay={0.05 + (i % 3) * 0.1}>
                <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{p.name}</h3>
                  <p className="mb-5 leading-relaxed text-gray-600">{p.description}</p>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-600">{cfg.featuresLabel}</p>
                  <BulletList items={p.features} className="mb-5" />
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-600">{cfg.benefitsLabel}</p>
                  <BulletList items={p.benefits} className="mb-5" />
                  {p.stats && (
                    <>
                      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-600">{cfg.statsLabel}</p>
                      <BulletList items={p.stats} className="mb-5" />
                    </>
                  )}
                  {p.revenue && <p className="rounded-lg bg-brand-50 px-4 py-2 text-center font-bold text-brand-700">{p.revenue}</p>}
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-12">
            <StatTiles items={cfg.stats} />
          </div>
        </div>
      </section>

      {/* Framework */}
      {cfg.strategies && (
        <section className="bg-gradient-to-b from-gray-50 to-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <AnimatedSection>
              <SectionHeading title={fA} accent={fB} subtitle={cfg.frameworkLead} className="mb-12" />
            </AnimatedSection>
            <TitledCards cols="md:grid-cols-2 lg:grid-cols-4" items={cfg.strategies.map((s) => ({ title: s.title, desc: s.description, bullets: s.features }))} />
          </div>
        </section>
      )}

      {/* Quote form */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <SectionHeading title={cfg.formTitle} subtitle={cfg.formLead} className="mb-10" />
          </AnimatedSection>
          <AnimatedSection>
            <DemoForm
              formLabel={cfg.formTitle}
              fields={platformFields(cfg.fields)}
              submitLabel={cfg.submit}
              note={<p>{cfg.note}</p>}
              successTitle="Quote form looks good"
              successBody="Nothing has been submitted. On a live site, the team would review your details and reply by email."
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading dark title={wA} accent={wB} subtitle={cfg.whyLead} className="mb-12" />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {cfg.why.map((w, i) => (
              <AnimatedSection key={w.title} delay={0.1 + i * 0.08}>
                <div className="h-full rounded-2xl bg-white/5 p-6 text-center">
                  <h3 className="mb-3 text-xl font-bold text-white">{w.title}</h3>
                  <p className="leading-relaxed text-gray-300">{w.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-brand-50 to-white py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <AnimatedSection>
            <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">{cfg.cta.title}</h2>
            <p className="mx-auto mb-8 max-w-3xl text-xl text-gray-600">{cfg.cta.text}</p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:from-brand-600 hover:to-brand-700 hover:shadow-xl">
                {cfg.cta.primary} <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center rounded-xl border-2 border-gray-900 px-8 py-4 font-bold text-gray-900 transition duration-300 hover:bg-gray-900 hover:text-white">
                {cfg.cta.secondary}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default function QuoteForm({ id }) {
  if (id === 'general') return <General />
  return <Platform cfg={pages[id]} id={id} />
}

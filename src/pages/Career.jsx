import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Briefcase, Clock, CheckCircle, Trophy, GraduationCap, ShieldCheck, Rocket } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import DemoForm from '../components/DemoForm'
import { CTAWrap } from '../components/CTASection'
import { O } from '../content/original'
import { hiringShown, careerCta } from '../content/extra'
import { useDocTitle } from '../hooks/useDocTitle'

const perkIcons = [Trophy, GraduationCap, ShieldCheck, Rocket]

function QuickApply({ role, onCancel }) {
  const c = O.career
  const m = c.modalFields
  const fields = [
    { name: 'position', label: m.position, type: 'text', exact: true, readOnly: true, wide: true },
    { name: 'name', label: m.name, type: 'text', required: true, wide: true, autoComplete: 'name', placeholder: m.namePh },
    { name: 'email', label: m.email, type: 'email', required: true, autoComplete: 'email', placeholder: m.emailPh },
    { name: 'phone', label: m.phone, type: 'tel', required: true, autoComplete: 'tel', placeholder: m.phonePh },
    { name: 'message', label: m.message, type: 'textarea', required: true, rows: 4, maxLength: 2000, placeholder: m.messagePh },
  ]
  return (
    <DemoForm
      formLabel={`Apply for ${role}`}
      title={`Apply for ${role}`}
      lead={c.modalLead}
      fields={fields}
      initial={{ position: role }}
      submitLabel="Submit Application"
      successTitle="Application form looks good"
      successBody="Nothing has been submitted. On a live site, the team would review your application and reply by email."
      onReset={onCancel}
      actions={
        <button type="button" onClick={onCancel} className="rounded-lg border-2 border-gray-300 px-6 py-2.5 font-semibold text-gray-700 transition duration-300 hover:border-brand-500 hover:text-brand-600">
          {c.cancel}
        </button>
      }
    />
  )
}

export default function Career() {
  const c = O.career
  const [open, setOpen] = useState(null)
  useDocTitle('Careers')
  const words = c.title.split(' ')
  const [wA, wB] = [c.whyTitle.split(' ').slice(0, 3).join(' '), c.whyTitle.split(' ').slice(3).join(' ')]
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={null} title={words.slice(0, 2).join(' ')} accent={words.slice(2).join(' ')} size="md">
        {c.lead}
      </PageHeader>

      {/* Why work */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading title={wA} accent={wB} subtitle={c.whyLead} className="mb-12" />
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((p, i) => {
              const Icon = perkIcons[i]
              return (
                <AnimatedSection key={p.title} delay={0.05 + i * 0.08}>
                  <div className="h-full rounded-2xl bg-white p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600">
                      <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-gray-900">{p.title}</h3>
                    <p className="text-gray-600">{p.description}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <SectionHeading title={c.rolesTitle.split(' ')[0]} accent={c.rolesTitle.split(' ').slice(1).join(' ')} subtitle={c.rolesLead} className="mb-12" />
          </AnimatedSection>
          <div className="space-y-8">
            {c.roles.map((r, i) => (
              <AnimatedSection key={r.title} delay={0.05 + i * 0.05}>
                <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl md:p-8">
                  <h3 className="text-2xl font-bold text-gray-900">{r.title}</h3>
                  <p className="mb-3 font-semibold text-brand-600">{r.department}</p>
                  <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                    <span className="inline-flex items-center"><MapPin className="mr-1 h-4 w-4" aria-hidden="true" />{r.location}</span>
                    <span className="inline-flex items-center"><Briefcase className="mr-1 h-4 w-4" aria-hidden="true" />{r.type}</span>
                    <span className="inline-flex items-center"><Clock className="mr-1 h-4 w-4" aria-hidden="true" />{r.experience}</span>
                  </div>
                  <p className="mb-4 leading-relaxed text-gray-600">{r.description}</p>
                  <h4 className="mb-2 font-semibold text-gray-900">{c.requirements}</h4>
                  <ul className="mb-6 space-y-2 text-sm text-gray-600">
                    {r.requirements.map((n) => (
                      <li key={n} className="flex items-start">
                        <CheckCircle className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
                        {n}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setOpen(open === r.title ? null : r.title)}
                      aria-expanded={open === r.title}
                      className="rounded-lg border-2 border-brand-500 px-5 py-2 font-semibold text-brand-600 transition duration-300 hover:bg-brand-50"
                    >
                      {c.quick}
                    </button>
                    <Link
                      to="/career/apply"
                      state={{ role: r.title }}
                      className="rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2 text-center font-semibold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700"
                    >
                      {c.full}
                    </Link>
                  </div>
                  {open === r.title && (
                    <div className="mt-6">
                      <QuickApply role={r.title} onCancel={() => setOpen(null)} />
                    </div>
                  )}
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading dark title={c.hiringTitle.split(' ').slice(0, 2).join(' ')} accent={c.hiringTitle.split(' ').slice(2).join(' ')} subtitle={c.hiringLead} className="mb-12" />
          </AnimatedSection>
          <ol className="grid gap-8 md:grid-cols-4">
            {hiringShown.map((s, i) => (
              <AnimatedSection key={s.step} delay={0.1 + i * 0.08}>
                <li className="list-none text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-xl font-bold text-white">{s.step}</div>
                  <h3 className="mb-2 text-xl font-bold text-white">{s.title}</h3>
                  <p className="text-gray-300">{s.description}</p>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </section>

      <CTAWrap heading={careerCta.heading} sub={careerCta.sub} primary={{ to: '/contact', label: 'Get Started' }} secondary={{ to: '/service', label: 'See Services' }} />
    </div>
  )
}

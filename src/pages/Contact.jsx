import { Phone, Mail, Clock, Facebook, Twitter, Linkedin } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ContactMap from '../components/ContactMap'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import DemoForm from '../components/DemoForm'
import Accordion from '../components/Accordion'
import { O } from '../content/original'
import { contactFaqs } from '../content/extra'
import { useDocTitle } from '../hooks/useDocTitle'

const icons = { Phone, Email: Mail, 'Business Hours': Clock }

export default function Contact() {
  const c = O.contact
  const f = c.fields
  useDocTitle('Contact')
  const fields = [
    { name: 'name', label: f.name.label, type: 'text', required: true, autoComplete: 'name', placeholder: f.name.placeholder },
    { name: 'email', label: f.email.label, type: 'email', required: true, autoComplete: 'email', placeholder: f.email.placeholder },
    { name: 'phone', label: f.phone.label, type: 'tel', autoComplete: 'tel', placeholder: f.phone.placeholder },
    { name: 'company', label: f.company.label, type: 'text', autoComplete: 'organization', placeholder: f.company.placeholder },
    { name: 'service', label: f.service.label, type: 'select', wide: true, placeholder: f.service.placeholder, options: c.services },
    { name: 'message', label: f.message.label, type: 'textarea', required: true, maxLength: 2000, placeholder: f.message.placeholder },
  ]
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={null} title={c.title.split(' ')[0]} accent={c.title.split(' ').slice(1).join(' ')} size="md">
        {c.lead}
      </PageHeader>

      {/* Info cards */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {c.info.map((i, k) => {
              const Icon = icons[i.title] || Mail
              return (
                <AnimatedSection key={i.title} delay={0.05 + k * 0.08}>
                  <div className="h-full rounded-2xl bg-white p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600">
                      <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                    </div>
                    <h2 className="mb-3 text-xl font-bold text-gray-900">{i.title}</h2>
                    {i.details.map((x) => (
                      <p key={x} className="font-semibold text-gray-800">{x.includes(': ') ? (
                          <>
                            {x.slice(0, x.indexOf(': ') + 1)}{' '}
                            <span className="whitespace-nowrap">{x.slice(x.indexOf(': ') + 2)}</span>
                          </>
                        ) : x}</p>
                    ))}
                    <p className="mt-2 text-sm text-gray-600">{i.description}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Form + side column */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-7">
            <DemoForm
              formLabel={c.formTitle}
              title={c.formTitle}
              fields={fields}
              submitLabel={c.submit}
              successTitle="Message form looks good"
              successBody="Nothing has been sent. On a live site, the team would read your message and reply by email."
            />
          </AnimatedSection>
          <div className="space-y-6 lg:col-span-5">
            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl bg-white p-6 shadow-lg">
                <h2 className="mb-4 text-xl font-bold text-gray-900">Find Us</h2>
                <ContactMap className="rounded-lg border border-gray-200" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div className="rounded-2xl bg-white p-6 shadow-lg">
                <h2 className="mb-4 text-xl font-bold text-gray-900">{c.followUs}</h2>
                <div className="flex gap-4">
                  {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                    <a key={n} href="#" aria-label={n} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition duration-300 hover:bg-brand-500 hover:text-white">
                      <Ic className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6">
                <h2 className="mb-2 text-xl font-bold text-gray-900">{c.quick.title}</h2>
                <p className="text-gray-700">{c.quick.text}</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.25}>
              <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white">
                <h2 className="mb-2 text-xl font-bold">{c.free.title}</h2>
                <p className="text-brand-50">{c.free.text}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <SectionHeading title={c.faqTitle.split(' ').slice(0, 2).join(' ')} accent={c.faqTitle.split(' ').slice(2).join(' ')} className="mb-12" />
          </AnimatedSection>
          <AnimatedSection>
            <Accordion items={contactFaqs} idPrefix="contact-faq" />
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

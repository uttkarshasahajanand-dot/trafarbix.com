import PageHeader from '../components/PageHeader'
import { O } from '../content/original'
import { privacySections } from '../content/extra'
import { brand } from '../brand'
import { useDocTitle } from '../hooks/useDocTitle'

export default function PrivacyPolicy() {
  useDocTitle('Privacy policy')
  const address = O.contact.info.find((i) => i.title === 'Address').details.join(', ')
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={null} title="Privacy" accent="Policy" size="md">
        Last updated: {new Date().toLocaleDateString()}
      </PageHeader>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-6">
          <div className="space-y-8 rounded-2xl bg-white p-6 shadow-lg md:p-8">
            {privacySections.map((s, i) => (
              <section key={s.h} id={`p-${i}`} className="scroll-mt-32">
                <h2 className="mb-4 text-2xl font-semibold text-brand-600">{s.h}</h2>
                <div className="space-y-3 leading-relaxed text-gray-700">
                  {s.p.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                  {s.list && (
                    <ul className="ml-6 list-disc space-y-1 marker:text-brand-500">
                      {s.list.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
            <section id="p-contact" className="scroll-mt-32">
              <h2 className="mb-4 text-2xl font-semibold text-brand-600">10. Contact Us</h2>
              <p className="mb-4 leading-relaxed text-gray-700">{O.privacy.contactLead}</p>
              <div className="rounded-xl border border-brand-200 bg-brand-50 p-5 text-gray-700">
                <p><strong>Email:</strong> <a className="text-brand-600 hover:underline" href={`mailto:${brand.email}`}>{brand.email}</a></p>
                <p><strong>Phone:</strong> {O.privacy.phone}</p>
                <p><strong>Address:</strong> {address}</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Check, Star, ExternalLink } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'

// Content blocks built only from Trafarbix's existing classes and tokens.

/** "Sponsored" banner: linked image, title, ad note and a button. */
export function AdBanner({ ad }) {
  return (
    <AnimatedSection delay={0.1}>
      <div className="mx-auto mb-12 max-w-6xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
        <Link to={ad.href} aria-label={ad.title}>
          <img src={ad.image} alt={ad.title} width="1200" height="300" loading="lazy" className="h-32 w-full object-cover md:h-48" />
        </Link>
        <div className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="font-semibold text-gray-900">{ad.title}</p>
            <p className="text-sm text-gray-500">{ad.note}</p>
          </div>
          <Link to={ad.href} className="inline-flex shrink-0 items-center rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 font-semibold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700">
            {ad.label}
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  )
}

export function BulletList({ items, className = '' }) {
  return (
    <ul className={`space-y-2 text-sm text-gray-600 ${className}`}>
      {items.map((b) => (
        <li key={b} className="flex items-start">
          <Check className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  )
}

/** Big stat tiles. items: [{value,label}] */
export function StatTiles({ items, cols = 'md:grid-cols-2 lg:grid-cols-4', dark = false }) {
  return (
    <div className={`grid gap-8 text-center ${cols}`}>
      {items.map((s, i) => (
        <AnimatedSection key={s.label} delay={0.1 + i * 0.08}>
          <div className={`h-full rounded-2xl p-6 ${dark ? 'bg-white/5' : 'bg-white shadow-lg'}`}>
            <p className={`mb-2 break-words text-4xl font-extrabold xl:text-5xl ${dark ? 'text-brand-400' : 'text-brand-600'}`}>{s.value}</p>
            <p className={dark ? 'text-gray-300' : 'text-gray-600'}>{s.label}</p>
          </div>
        </AnimatedSection>
      ))}
    </div>
  )
}

/** Plain titled cards. items: [{title, desc, bullets?, img?}] */
export function TitledCards({ items, cols, center = false }) {
  // Default layout: 3 columns on desktop. Use a 6-column track so a final short row is
  // filled by wider cards (no empty cells): remainder 2 -> last two span half the row each,
  // remainder 1 -> last four form a 2x2 block. On tablet an odd last card spans both columns.
  const n = items.length
  const r = n % 3
  const spanLg = (i) => {
    const fromEnd = n - i
    if ((r === 2 && fromEnd <= 2) || (r === 1 && n >= 4 && fromEnd <= 4)) return 'lg:col-span-3'
    return 'lg:col-span-2'
  }
  const spanMd = (i) => (n % 2 === 1 && i === n - 1 ? 'md:col-span-2' : '')
  return (
    <div className={`grid gap-8 ${cols || 'md:grid-cols-2 lg:grid-cols-6'}`}>
      {items.map((c, i) => (
        <AnimatedSection key={c.title} className={cols ? '' : `${spanMd(i)} ${spanLg(i)}`.trim()} delay={0.05 + (i % 3) * 0.1}>
          <div className={`group h-full overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${center ? 'text-center' : ''}`}>
            {c.img && (
              <div className="h-44 overflow-hidden bg-gray-100">
                <img src={c.img} alt={c.title} width="800" height="560" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            )}
            <div className="p-6">
              <h3 className="mb-3 text-xl font-bold text-gray-900">{c.title}</h3>
              {c.desc && <p className="mb-4 leading-relaxed text-gray-600">{c.desc}</p>}
              {c.bullets && <BulletList items={c.bullets} />}
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  )
}

/** Section of testimonial cards. */
export function TestimonialCards({ items }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {items.map((t, i) => (
        <AnimatedSection key={t.name} delay={0.1 + i * 0.1}>
          <div className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4 flex" aria-label={`${t.rating || 5} out of 5`}>
              {Array.from({ length: t.rating || 5 }).map((_, k) => (
                <Star key={k} className="h-5 w-5 fill-current text-brand-500" aria-hidden="true" />
              ))}
            </div>
            <p className="mb-6 flex-1 leading-relaxed text-gray-700">“{t.content}”</p>
            <div className="flex items-center">
              <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 font-bold text-white" aria-hidden="true">{t.name.charAt(0)}</div>
              <div>
                <p className="font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-600">{t.role}, {t.company}</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  )
}

/** Heading + card grid section for service detail pages. */
export function CardBlock({ block, alt = false }) {
  const [t1, ...rest] = (block.heading || '').split(' ')
  return (
    <section className={`${alt ? 'bg-gradient-to-b from-gray-50 to-white' : 'bg-white'} py-16`}>
      <div className="mx-auto max-w-7xl px-6">
        {block.label && (
          <AnimatedSection>
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-wide text-brand-600">{block.label}</p>
          </AnimatedSection>
        )}
        {block.heading ? (
          <AnimatedSection>
            <SectionHeading title={t1} accent={rest.join(' ')} subtitle={block.lead} className="mb-12" />
          </AnimatedSection>
        ) : null}
        <TitledCards items={block.cards} />
      </div>
    </section>
  )
}

import AnimatedSection from './AnimatedSection'

/** Dark inner-page header: eyebrow pill, H1 with gradient keyword, subtitle, optional actions. */
export default function PageHeader({ eyebrow, title, accent, children, actions, size = 'lg' }) {
  return (
    <section className={`relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900 text-white ${size === 'lg' ? 'py-20' : 'py-16'}`}>
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <AnimatedSection>
          <div className="text-center">
            {eyebrow && (
              <div className="mb-6 inline-block rounded-full border border-brand-500/30 bg-brand-500/20 px-4 py-2 text-sm font-semibold text-white">
                {eyebrow}
              </div>
            )}
            <h1 className={`mb-6 font-extrabold text-white ${size === 'lg' ? 'text-5xl md:text-6xl' : 'text-4xl md:text-5xl'}`}>
              {title}{' '}
              {accent && <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">{accent}</span>}
            </h1>
            {children && <p className="mx-auto max-w-4xl text-xl leading-relaxed text-gray-300 md:text-2xl">{children}</p>}
            {actions && <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">{actions}</div>}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

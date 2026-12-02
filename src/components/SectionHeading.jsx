/** Centered section heading: title with a brand-colored accent, and a subtitle. */
export default function SectionHeading({ title, accent, subtitle, dark = false, as: Tag = 'h2', className = 'mb-16' }) {
  return (
    <div className={`text-center ${className}`}>
      <Tag className={`mb-6 text-4xl font-bold md:text-5xl ${dark ? 'text-white' : 'text-gray-900'}`}>
        {title} {accent && <span className={dark ? 'text-brand-400' : 'text-brand-600'}>{accent}</span>}
      </Tag>
      {subtitle && (
        <p className={`mx-auto max-w-4xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{subtitle}</p>
      )}
    </div>
  )
}

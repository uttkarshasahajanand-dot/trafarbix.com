export default function Field({ field, value, error, onChange, onBlur }) {
  const id = `field-${field.name}`
  const errId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errId : null, field.hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name: field.name,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': describedBy,
    'aria-required': field.required ? 'true' : undefined,
    readOnly: field.readOnly || undefined,
    onBlur: () => onBlur(field.name),
  }
  const errorEl = error && (
    <p id={errId} role="alert" className="mt-2 text-sm font-medium text-red-600">{error}</p>
  )
  const labelCls = field.hideLabel ? 'sr-only' : 'mb-2 block text-sm font-semibold text-gray-700'

  if (field.type === 'checkboxes') {
    return (
      <fieldset className="md:col-span-2" aria-describedby={describedBy}>
        <legend className={labelCls}>
          {field.label}
          {field.required && <span className="text-red-600" aria-hidden="true"> *</span>}
        </legend>
        <div className="flex flex-wrap gap-3">
          {field.options.map((o, i) => {
            const on = value.includes(o)
            return (
              <label
                key={o}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${on ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-300 bg-white text-gray-700 hover:border-brand-300'} focus-within:ring-2 focus-within:ring-brand-500/40`}
              >
                <input
                  id={i === 0 ? id : undefined}
                  type="checkbox"
                  className="h-4 w-4 accent-brand-600"
                  checked={on}
                  onChange={() => onChange(field.name, on ? value.filter((x) => x !== o) : [...value, o])}
                />
                {o}
              </label>
            )
          })}
        </div>
        {field.hint && <p id={hintId} className="mt-1 text-sm text-gray-500">{field.hint}</p>}
        {errorEl}
      </fieldset>
    )
  }

  let control
  if (field.type === 'select') {
    control = (
      <select {...common} className="input" value={value} onChange={(e) => onChange(field.name, e.target.value)}>
        {!field.noPlaceholder && <option value="">{field.placeholder || 'Select one'}</option>}
        {field.options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    )
  } else if (field.type === 'textarea') {
    control = (
      <textarea {...common} rows={field.rows || 5} className="input" placeholder={field.placeholder} value={value} onChange={(e) => onChange(field.name, e.target.value)} />
    )
  } else {
    control = (
      <input
        {...common}
        type={field.type}
        min={field.min}
        step={field.step}
        inputMode={field.type === 'tel' ? 'tel' : undefined}
        autoComplete={field.autoComplete}
        className="input"
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
      />
    )
  }

  return (
    <div className={field.wide || field.type === 'textarea' ? 'md:col-span-2' : ''}>
      <label htmlFor={id} className={labelCls}>
        {field.label}
        {field.required ? (
          <span className="text-red-600" aria-hidden="true"> *</span>
        ) : (
          !field.exact && <span className="ml-2 text-xs font-normal text-gray-500">optional</span>
        )}
      </label>
      {control}
      {field.hint && <p id={hintId} className="mt-1 text-sm text-gray-500">{field.hint}</p>}
      {errorEl}
      {field.type === 'textarea' && field.minLength && (
        <p className="mt-1 text-right text-xs text-gray-500">{String(value).trim().length}/{field.minLength} min</p>
      )}
    </div>
  )
}

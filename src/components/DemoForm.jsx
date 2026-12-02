import { CheckCircle2 } from 'lucide-react'
import useForm from '../hooks/useForm'
import Field from './Field'

export const DEMO_NOTE = 'Demo only - this form validates in your browser and does not send your details anywhere.'

/**
 * Frontend-only form. Validates client-side, then shows an honest demo success state.
 * Optional slots: title, lead (above fields), extra (after fields, e.g. file upload), validateExtra,
 * actions (extra buttons beside submit), note (small print under the actions), onDone (success footer node).
 */
export default function DemoForm({
  fields,
  initial,
  submitLabel = 'Submit',
  successTitle = 'Form looks good',
  successBody,
  formLabel,
  title,
  lead,
  extra,
  validateExtra,
  actions,
  note,
  successFooter,
  onReset,
  cols = 'md:grid-cols-2',
}) {
  const { values, errors, done, setValue, blur, submit, reset } = useForm(fields, initial)
  const count = Object.values(errors).filter(Boolean).length

  const doReset = () => {
    reset()
    if (onReset) onReset()
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 shadow-lg md:p-8" role="status">
        <CheckCircle2 className="mb-3 h-10 w-10 text-brand-600" aria-hidden="true" />
        <h3 className="mb-3 text-2xl font-bold text-gray-900">{successTitle}</h3>
        <p className="mb-2 font-semibold text-gray-800">{DEMO_NOTE}</p>
        {successBody && <p className="mb-5 text-gray-600">{successBody}</p>}
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={doReset} className="rounded-lg bg-brand-600 px-5 py-2 font-semibold text-white transition duration-300 hover:bg-brand-700">Start over</button>
          {successFooter}
        </div>
      </div>
    )
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const extraOk = validateExtra ? validateExtra() : true
    submit(e, extraOk)
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label={formLabel} className="rounded-2xl bg-white p-6 shadow-lg md:p-8">
      {title && <h2 className="mb-4 text-2xl font-bold text-gray-900">{title}</h2>}
      {lead && <p className="mb-6 text-gray-600">{lead}</p>}
      {count > 0 && (
        <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {count === 1 ? 'One field needs a fix.' : `${count} fields need a fix.`} Check the highlighted fields below.
        </p>
      )}
      <div className={`grid gap-6 ${cols}`}>
        {fields.filter((f) => !f.showIf || values[f.showIf.name] === f.showIf.value).map((f) => (
          <Field key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={setValue} onBlur={blur} />
        ))}
      </div>
      {extra}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-8 py-3 font-bold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700">{submitLabel}</button>
        {actions}
      </div>
      {note && <div className="mt-4 space-y-1 text-sm text-gray-500">{note}</div>}
      <p className="mt-3 max-w-xl text-sm text-gray-500">{DEMO_NOTE}</p>
    </form>
  )
}

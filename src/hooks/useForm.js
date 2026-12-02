import { useState, useCallback } from 'react'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i

export function validateField(f, value) {
  const label = String(f.label).replace(/[ ]*[*][ ]*$/, '')
  const v = Array.isArray(value) ? value : String(value ?? '').trim()
  const empty = Array.isArray(v) ? v.length === 0 : v === ''
  if (f.required && empty) {
    return f.type === 'select' || f.type === 'checkboxes' ? `Choose an option for ${label.toLowerCase()}.` : `${label} is required.`
  }
  if (empty) return ''
  if (f.type === 'email' && !EMAIL.test(v)) return 'Enter a valid email address, like name@company.com.'
  if (f.type === 'tel') {
    const digits = v.replace(/\D/g, '')
    if (!/^\+?[\d\s().-]+$/.test(v) || digits.length < 7 || digits.length > 15) return 'Enter a valid phone number (7 to 15 digits).'
  }
  if (f.type === 'url' && !URL_RE.test(v)) return 'Enter a valid website, like example.com or https://example.com.'
  if (f.type === 'number') {
    const n = Number(v)
    if (Number.isNaN(n)) return 'Enter a number.'
    if (f.min !== undefined && n < f.min) return `Enter a number of ${f.min} or more.`
    if (f.max !== undefined && n > f.max) return `Enter a number of ${f.max} or less.`
  }
  if (f.minLength && v.length < f.minLength) return `Please write at least ${f.minLength} characters (${v.length} so far).`
  if (f.maxLength && v.length > f.maxLength) return `Keep it under ${f.maxLength} characters.`
  return ''
}

export default function useForm(fields, initial = {}) {
  const blank = () =>
    Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? (f.type === 'checkboxes' ? [] : '')]))
  const [values, setValues] = useState(blank)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const setValue = useCallback((name, value) => {
    setValues((p) => ({ ...p, [name]: value }))
    setErrors((p) => (p[name] ? { ...p, [name]: '' } : p))
  }, [])

  const blur = (name) => {
    const f = fields.find((x) => x.name === name)
    if (!f) return
    setErrors((p) => ({ ...p, [name]: validateField(f, values[name]) }))
  }

  const submit = (e, extraOk = true) => {
    e.preventDefault()
    const next = {}
    fields.forEach((f) => {
      if (f.showIf && values[f.showIf.name] !== f.showIf.value) return
      const msg = validateField(f, values[f.name])
      if (msg) next[f.name] = msg
    })
    setErrors(next)
    const keys = Object.keys(next)
    if (keys.length || !extraOk) {
      requestAnimationFrame(() => document.getElementById(`field-${keys[0]}`)?.focus())
      return false
    }
    setDone(true)
    return true
  }

  const reset = () => {
    setValues(blank())
    setErrors({})
    setDone(false)
  }

  return { values, errors, done, setValue, blur, submit, reset }
}

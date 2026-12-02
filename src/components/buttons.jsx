import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const base = 'inline-flex items-center justify-center rounded-xl px-8 py-4 font-bold transition duration-300'

export function PrimaryButton({ to, children, arrow = true, className = '', ...rest }) {
  return (
    <Link
      to={to}
      className={`${base} bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg hover:-translate-y-1 hover:from-brand-600 hover:to-brand-700 hover:shadow-xl ${className}`}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />}
    </Link>
  )
}

export function OutlineButton({ to, children, dark = true, className = '' }) {
  return (
    <Link
      to={to}
      className={`${base} border-2 ${dark ? 'border-white text-white hover:bg-white hover:text-gray-900' : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'} ${className}`}
    >
      {children}
    </Link>
  )
}

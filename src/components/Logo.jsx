import { useId } from 'react'

/** Trafarbix mark: a rounded square holding a T whose crossbar turns into a forward arrow. */
export function LogoMark({ size = 40, className = '' }) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-labelledby={id}
      focusable="false"
    >
      <title id={id}>Trafarbix</title>
      <rect width="40" height="40" rx="9" fill="#ea580c" />
      <path d="M9 11h16.5v-4.5L34 13.5l-8.5 7V16H9z" fill="#fff" />
      <rect x="15.5" y="16" width="5.5" height="16" rx="1.5" fill="#fff" />
    </svg>
  )
}

export default function Logo({ variant = 'color', size = 40, className = '' }) {
  const light = variant === 'light'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={size} />
      <span
        className={`font-semibold leading-none tracking-tight ${light ? 'text-white' : 'text-gray-900'}`}
        style={{ fontSize: size * 0.6 }}
      >
        Trafarbix
      </span>
    </span>
  )
}

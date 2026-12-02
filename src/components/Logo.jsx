// Brand logo: the designer-provided SVG artwork (/image/trafarbix-logo.svg and /image/trafarbix-mark.svg).
// Both files are tightly cropped copies of public/image/5.Trafarbix.svg; the artwork and colours are untouched.
const LOGO_RATIO = 4548 / 1083

/** The symbol only (square). size = height in px. */
export function LogoMark({ size = 40, className = '' }) {
  return (
    <img
      src="/image/trafarbix-mark.svg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`block max-w-none ${className}`}
      decoding="async"
    />
  )
}

/**
 * variant 'color' (default): for light backgrounds, the logo is shown as designed.
 * variant 'light': for the charcoal footer. The wordmark is black, so the logo sits on a small white plate
 * instead of being recoloured.
 * size = height in px; the width follows the aspect ratio.
 */
export default function Logo({ variant = 'color', size = 40, className = '' }) {
  const img = (
    <img
      src="/image/trafarbix-logo.svg"
      alt="Trafarbix"
      width={Math.round(size * LOGO_RATIO)}
      height={size}
      className="block w-auto max-w-none"
      style={{ height: size }}
      decoding="async"
    />
  )
  if (variant === 'light') {
    return <span className={`inline-flex items-center rounded-lg bg-white px-3 py-2 ${className}`}>{img}</span>
  }
  return <span className={`inline-flex items-center ${className}`}>{img}</span>
}

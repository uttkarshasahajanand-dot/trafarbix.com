import { PrimaryButton, OutlineButton } from '../components/buttons'
import { useDocTitle } from '../hooks/useDocTitle'

export default function NotFound() {
  useDocTitle('Page not found')
  return (
    <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900 py-24 text-center text-white md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <p className="mb-4 text-7xl font-extrabold text-brand-400 md:text-9xl" aria-hidden="true">404</p>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Page not found</h1>
        <p className="mx-auto mb-8 max-w-xl text-xl text-gray-300">The page you asked for does not exist, or it has moved. Head back to somewhere that does.</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <PrimaryButton to="/" arrow={false}>Back home</PrimaryButton>
          <OutlineButton to="/service">See services</OutlineButton>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Mail, ChevronDown, ChevronRight } from 'lucide-react'
import Logo from '../components/Logo'
import { brand, nav } from '../brand'
import { servicesMenu as services } from '../content/extra'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const closeTimer = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
    setIsServicesOpen(false)
  }, [location.pathname])

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setIsServicesOpen(true)
  }
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setIsServicesOpen(false), 150)
  }

  const activeCls = 'bg-brand-50 text-base font-extrabold text-brand-600 lg:text-lg'
  const idleCls = 'text-sm font-semibold text-gray-800 hover:bg-brand-50 hover:text-brand-600 lg:text-base'

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <a href="#main" className="sr-only z-[60] rounded-md bg-white px-4 py-2 font-semibold text-brand-700 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      {/* Top bar */}
      <div className="bg-brand-600 py-2 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-sm">
          <div className="flex items-center">
            <Mail className="mr-1 h-4 w-4" aria-hidden="true" />
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </div>
          <div className="hidden md:block">
            <Link to="/offer" className="hover:underline">Free Consultation Available</Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="bg-white" aria-label="Main">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center" aria-label="Trafarbix home">
              <Logo size={40} />
            </Link>

            <div className="hidden items-center space-x-1 md:flex lg:space-x-8">
              {nav.map((item) =>
                item.label === 'Services' ? (
                  <div key={item.label} className="relative" onMouseEnter={openServices} onMouseLeave={scheduleClose}>
                    <button
                      type="button"
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center rounded-md px-2 py-2 transition lg:px-3 ${location.pathname.startsWith('/service') ? activeCls : idleCls}`}
                      onClick={() => setIsServicesOpen((v) => !v)}
                    >
                      Services <ChevronDown className="ml-1 h-4 w-4" aria-hidden="true" />
                    </button>
                    {isServicesOpen && (
                      <div className="absolute left-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-xl" onMouseEnter={openServices} onMouseLeave={scheduleClose}>
                        <Link to="/service" onClick={() => setIsServicesOpen(false)} className="flex items-center justify-between rounded-t-lg border-b border-gray-100 px-4 py-3 font-semibold text-gray-900 hover:bg-gray-50">
                          <span>All services</span>
                          <ChevronRight className="h-4 w-4 text-brand-500" aria-hidden="true" />
                        </Link>
                        {services.map((s) => (
                          <Link key={s.to} to={s.to} onClick={() => setIsServicesOpen(false)} className="flex items-center justify-between px-4 py-3 text-gray-800 last:rounded-b-lg hover:bg-gray-50">
                            <span>{s.label}</span>
                            <ChevronRight className="h-4 w-4 text-brand-500" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`rounded-md px-2 py-2 transition lg:px-3 duration-300 ${location.pathname === item.to || (item.label === 'Career' && location.pathname.startsWith('/career')) ? activeCls : idleCls}`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>

            <div className="hidden md:block">
              <Link to="/quote" className="rounded-full bg-brand-500 px-4 py-2 text-sm font-bold text-white transition duration-300 hover:bg-brand-600 lg:px-6 lg:text-base">
                Get Quote
              </Link>
            </div>

            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                className="text-gray-700 hover:text-brand-500"
              >
                {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div id="mobile-menu" className="md:hidden">
            <div className="space-y-1 bg-gray-50 px-2 pb-3 pt-2 sm:px-3">
              {nav.map((item) =>
                item.label === 'Services' ? (
                  <div key={item.label} className="px-3 py-2">
                    <Link to="/service" onClick={() => setIsMenuOpen(false)} className="mb-2 block font-semibold text-gray-800">Services</Link>
                    <div className="space-y-1">
                      {services.map((s) => (
                        <Link key={s.to} to={s.to} onClick={() => setIsMenuOpen(false)} className="block rounded-md px-3 py-2 text-base text-gray-700 hover:bg-brand-100 hover:text-brand-600">
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-md px-3 py-2 text-base font-medium transition duration-300 ${location.pathname === item.to ? 'bg-brand-100 text-brand-600' : 'text-gray-700 hover:bg-brand-100 hover:text-brand-600'}`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <div className="pt-4">
                <Link to="/quote" onClick={() => setIsMenuOpen(false)} className="block w-full rounded-full bg-brand-500 px-6 py-2 text-center font-bold text-white transition duration-300 hover:bg-brand-600">
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

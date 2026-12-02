import { Link } from 'react-router-dom'
import { Mail, Clock, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react'
import Logo from '../components/Logo'
import { O } from '../content/original'
import { brand } from '../brand'

export default function Footer() {
  const f = O.footer
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-4 inline-flex" aria-label="Trafarbix home">
              <Logo variant="light" size={40} />
            </Link>
            <p className="mb-4 leading-relaxed text-gray-300">{f.blurb}</p>
            <div className="flex space-x-4">
              {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                <a key={n} href="#" aria-label={n} className="text-gray-400 transition duration-300 hover:text-brand-500">
                  <Ic className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer services">
            <h2 className="mb-4 text-lg font-semibold">{f.servicesTitle}</h2>
            <ul className="space-y-2">
              {f.services.map((label) => (
                <li key={label}>
                  <Link to="/service" className="text-gray-300 transition duration-300 hover:text-brand-500">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer pages">
            <h2 className="mb-4 text-lg font-semibold">{f.quickTitle}</h2>
            <ul className="space-y-2">
              {f.quick.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="text-gray-300 transition duration-300 hover:text-brand-500">{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-lg font-semibold">{f.contactTitle}</h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <Mail className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-brand-500" aria-hidden="true" />
                <a href={`mailto:${brand.email}`} className="break-all text-gray-300 hover:text-brand-500">{f.email}</a>
              </div>
              <div className="flex items-start">
                <MapPin className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-brand-500" aria-hidden="true" />
                <p className="text-gray-300">{f.address}</p>
              </div>
              <div className="flex items-start">
                <Clock className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-brand-500" aria-hidden="true" />
                <p className="text-gray-300">
                  {f.hours.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
            <p className="mt-2 text-sm text-gray-400 md:mt-0">{f.built}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

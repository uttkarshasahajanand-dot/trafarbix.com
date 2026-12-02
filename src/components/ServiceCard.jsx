import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import ServiceIcon from './ServiceIcon'

export default function ServiceCard({ service }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="h-48 overflow-hidden bg-gray-100">
        <img
          src={service.image}
          alt=""
          width="640"
          height="400"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex justify-center">
          <ServiceIcon name={service.icon} />
        </div>
        <h3 className="mb-3 text-center text-xl font-bold text-gray-900">{service.title}</h3>
        <p className="mb-6 text-center leading-relaxed text-gray-600">{service.short}</p>
        <ul className="space-y-2 text-sm text-gray-600">
          {service.highlights.map((h) => (
            <li key={h} className="flex items-center">
              <CheckCircle className="mr-3 h-4 w-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto border-t border-gray-100 pt-4">
          <Link
            to={`/service/${service.slug}`}
            className="mt-2 block w-full rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 text-center font-semibold text-white transition duration-300 hover:from-brand-600 hover:to-brand-700"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  )
}

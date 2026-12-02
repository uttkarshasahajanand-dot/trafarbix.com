import { useRef, useState } from 'react'

/** Keyboard accessible tabs (arrow keys, Home, End). tabs: [{id,label,content}] */
export default function Tabs({ tabs, label }) {
  const [active, setActive] = useState(0)
  const refs = useRef([])
  const onKey = (e) => {
    let next = active
    if (e.key === 'ArrowRight') next = (active + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (active - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }
  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className="flex flex-wrap justify-center gap-3">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => (refs.current[i] = el)}
            role="tab"
            type="button"
            id={`tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-full px-5 py-2 font-semibold transition duration-300 ${active === i ? 'bg-brand-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-brand-50 hover:text-brand-600'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== i} tabIndex={0} className="mt-8">
          {t.content}
        </div>
      ))}
    </div>
  )
}

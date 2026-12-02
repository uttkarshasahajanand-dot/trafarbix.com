import { Search, Share2, Coins, Megaphone } from 'lucide-react'

const map = { Search, Share2, Coins, Megaphone }

export default function ServiceIcon({ name, className = 'h-9 w-9 text-brand-500' }) {
  const Icon = map[name] || Search
  return <Icon className={className} aria-hidden="true" />
}

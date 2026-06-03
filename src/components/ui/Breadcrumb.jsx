import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-2 text-sm font-body text-[#888888] mb-6 flex-wrap">
      <Link to="/" className="footer-link flex items-center gap-1"><Home className="w-3.5 h-3.5" /> Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <ChevronRight className="w-3.5 h-3.5 text-[#C9A84C]" />
          {item.href ? <Link to={item.href} className="footer-link">{item.label}</Link> : <span className="text-white">{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}

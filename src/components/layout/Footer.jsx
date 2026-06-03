import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'

const quick = [
  { to: '/shop', label: 'Shop All' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const sports = [
  { to: '/shop?category=football', label: 'Football' },
  { to: '/shop?category=cricket', label: 'Cricket' },
  { to: '/shop?category=gym-wear', label: 'Training' },
  { to: '/shop?category=running', label: 'Athletics' },
]

export default function Footer() {
  return (
    <footer className="bg-[#080808] mt-20">
      <div className="h-px w-full bg-[#C9A84C]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="font-display text-[32px] font-bold uppercase text-[#C9A84C] block">
              Aurex Sports
            </Link>
            <p className="font-body text-sm text-[#888888] mt-4 leading-relaxed">Premium team sportswear built for champions.</p>
            <div className="flex gap-3 mt-6">
              {['IG', 'FB', 'X'].map((s) => (
                <a key={s} href="#" className="w-10 h-10 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-white hover:text-[#C9A84C] hover:border-[#C9A84C] text-xs font-display rounded-[2px]">
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold uppercase text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quick.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold uppercase text-white mb-5">Sports</h4>
            <ul className="space-y-3">
              {sports.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold uppercase text-white mb-5">Contact</h4>
            <ul className="space-y-3 font-body text-[13px] text-[#888888]">
              <li className="flex gap-2"><Mail className="w-4 h-4 text-[#C9A84C] shrink-0" /> hello@aurexsports.com</li>
              <li className="flex gap-2"><Phone className="w-4 h-4 text-[#C9A84C] shrink-0" /> +92 305 662 3594</li>
              <li className="flex gap-2"><MapPin className="w-4 h-4 text-[#C9A84C] shrink-0" /> Valencia Town, Lahore</li>
              <li className="flex gap-2"><MessageCircle className="w-4 h-4 text-[#C9A84C] shrink-0" /> WhatsApp Support</li>
            </ul>
          </div>
        </div>
        <div className="h-px w-full bg-[rgba(201,168,76,0.2)] mt-12 mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-[#888888]">© {new Date().getFullYear()} Aurex Sports. All rights reserved.</p>
          <div className="flex gap-2">
            {['Visa', 'Mastercard', 'COD'].map((p) => (
              <span key={p} className="font-display text-[10px] uppercase border border-[rgba(201,168,76,0.3)] px-2 py-1 text-[#888888] rounded-[2px]">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import { Share2, Globe, Mail, MapPin, Phone, MessageCircle, Video } from 'lucide-react'
import Logo from './Logo'

const shopLinks = [
  { to: '/shop', label: 'All Products' },
  { to: '/shop?category=gym-wear', label: 'Gym Wear' },
  { to: '/shop?category=football', label: 'Football' },
  { to: '/shop?category=sneakers', label: 'Sneakers' },
]

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
]

const accountLinks = [
  { to: '/login', label: 'Login' },
  { to: '/signup', label: 'Sign Up' },
  { to: '/profile', label: 'My Account' },
  { to: '/wishlist', label: 'Wishlist' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Logo className="h-12" />
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              ASAD SPORTSWEAR delivers premium athletic apparel and gear. From gym wear to football kits,
              we equip athletes who demand excellence.
            </p>
            <div className="flex gap-4">
              {[Share2, Globe, MessageCircle, Video].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#e10600] hover:text-[#e10600] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase tracking-wide mb-4">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/50 text-sm hover:text-[#e10600] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase tracking-wide mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/50 text-sm hover:text-[#e10600] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase tracking-wide mb-4">Account</h4>
            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/50 text-sm hover:text-[#e10600] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-6">
          <div className="space-y-2 text-white/40 text-sm">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#e10600]" /> Lahore, Pakistan</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#e10600]" /> +92 300 1234567</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#e10600]" /> hello@asadsportswear.com</p>
          </div>
          <p className="text-white/30 text-sm">© {new Date().getFullYear()} ASAD SPORTSWEAR. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

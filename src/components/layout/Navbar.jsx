import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, Menu, X } from 'lucide-react'
import Logo from './Logo'
import SearchBar from './SearchBar'
import CartDrawer from './CartDrawer'
import { useCart } from '../../context/CartContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { cartCount } = useCart()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-t-2 border-[#C9A84C] transition-all duration-500"
        style={{
          paddingTop: scrolled ? '0.75rem' : '1.25rem',
          paddingBottom: scrolled ? '0.75rem' : '1.25rem',
          background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            <Logo />
            <nav className="hidden lg:flex items-center justify-center gap-10 flex-1">
              {navLinks.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-white hover:text-[#C9A84C]" aria-label="Search">
                <Search className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button onClick={() => setCartOpen(true)} className="relative p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-white hover:text-[#C9A84C]" aria-label="Cart">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-[#C9A84C] text-[#0A0A0A] text-[10px] font-bold flex items-center justify-center rounded-[2px] font-display">
                    {cartCount}
                  </span>
                )}
              </button>
              <Link to="/shop" className="hidden sm:inline-flex btn-primary text-xs py-2.5 px-5 min-h-[44px]">
                Shop Now
              </Link>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2.5 lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-white" aria-label="Menu">
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
          <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] lg:hidden bg-[#0A0A0A]">
            <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-6 p-2 text-white min-h-[44px] min-w-[44px]" aria-label="Close">
              <X className="w-8 h-8" />
            </button>
            <nav className="flex flex-col justify-center h-full px-8 gap-6">
              {navLinks.map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                  <NavLink to={l.to} end={l.to === '/'} onClick={() => setMobileOpen(false)} className={({ isActive }) => `font-display text-5xl font-bold uppercase ${isActive ? 'text-[#C9A84C]' : 'text-white'}`}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="absolute bottom-8 left-8 right-8 btn-primary text-center justify-center">
              Shop Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

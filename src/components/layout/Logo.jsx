import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

export default function Logo({ className = 'h-10' }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <img src={logo} alt="ASAD SPORTSWEAR" className={`${className} w-auto object-contain`} />
      <div className="hidden sm:block">
        <span className="font-display text-2xl tracking-wider text-white group-hover:text-[#e10600] transition-colors leading-none block">
          ASAD
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Sportswear</span>
      </div>
    </Link>
  )
}

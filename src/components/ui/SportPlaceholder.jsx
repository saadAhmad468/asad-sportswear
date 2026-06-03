const ICONS = {
  football: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" />
      <path d="M32 8 L38 20 L32 26 L26 20 Z M32 56 L38 44 L32 38 L26 44 Z M8 32 L20 26 L26 32 L20 38 Z M56 32 L44 38 L38 32 L44 26 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  ),
  cricket: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <path d="M12 52 L48 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 12 L52 4 L56 8 L48 16" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  ),
  basketball: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" />
      <path d="M32 4 L32 60 M4 32 Q32 20 60 32 M4 32 Q32 44 60 32" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  ),
  athletics: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <path d="M20 44 L32 20 L44 44" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="32" cy="14" r="6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  jersey: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <path d="M16 20 L24 12 L40 12 L48 20 L52 20 L52 56 L12 56 L12 20 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  ),
  gym: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <path d="M8 28 L8 36 M56 28 L56 36 M8 32 L20 32 L20 24 L44 24 L44 32 L56 32" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  ),
  sneakers: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <path d="M8 40 Q8 32 20 28 L48 24 Q56 24 56 32 L56 40 Q56 48 16 48 Q8 48 8 40 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  ),
  generic: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <path d="M32 8 L40 24 L56 28 L44 40 L46 56 L32 48 L18 56 L20 40 L8 28 L24 24 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  ),
}

const SIZES = { sm: 'w-8 h-8', md: 'w-14 h-14', lg: 'w-[60px] h-[60px]' }

export function getSportFromCategory(category) {
  const map = {
    football: 'football',
    cricket: 'cricket',
    'gym-wear': 'gym',
    running: 'athletics',
    hoodies: 'jersey',
    tracksuits: 'jersey',
    sneakers: 'sneakers',
    accessories: 'generic',
  }
  return map[category] || 'generic'
}

export default function SportPlaceholder({ sport = 'generic', size = 'lg', label, className = '' }) {
  return (
    <div className={`placeholder-pattern flex flex-col items-center justify-center w-full h-full text-[#C9A84C] ${className}`}>
      <div className={SIZES[size] || SIZES.lg}>{ICONS[sport] || ICONS.generic}</div>
      {label && <span className="font-body text-xs uppercase tracking-widest text-[#555] mt-3">{label}</span>}
    </div>
  )
}

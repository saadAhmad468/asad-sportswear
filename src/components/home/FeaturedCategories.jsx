import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SportPlaceholder from '../ui/SportPlaceholder'
import { CRICKET_IMAGE, CRICKET_IMAGE_ALT } from '../../utils/productImages'

const SPORTS = [
  { id: 'football', name: 'Football', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80', sport: 'football', fallbacks: [] },
  {
    id: 'cricket',
    name: 'Cricket',
    image: CRICKET_IMAGE,
    sport: 'cricket',
    fallbacks: [CRICKET_IMAGE_ALT, 'https://images.unsplash.com/photo-1774600551361-1b7674d1e48c?w=1200&q=80'],
  },
  { id: 'gym-wear', name: 'Training', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', sport: 'gym', fallbacks: [] },
]

function Tile({ item, className }) {
  const sources = [item.image, ...(item.fallbacks || [])]
  const [srcIndex, setSrcIndex] = useState(0)
  const src = sources[srcIndex]
  const exhausted = srcIndex >= sources.length

  const handleError = () => {
    if (srcIndex < sources.length - 1) {
      setSrcIndex((i) => i + 1)
    } else {
      setSrcIndex(sources.length)
    }
  }

  return (
    <Link to={`/shop?category=${item.id}`} className={`group relative block overflow-hidden min-h-[220px] ${className}`}>
      <div className="absolute inset-0 bg-[#1a1a1a]">
        {!exhausted ? (
          <img
            key={src}
            src={src}
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            onError={handleError}
          />
        ) : (
          <SportPlaceholder sport={item.sport} size="lg" />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent group-hover:from-black/75 transition-all" />
      <div className="absolute bottom-0 left-0 p-6 md:p-8 transition-transform group-hover:-translate-y-1">
        <h3 className="font-display text-4xl md:text-5xl font-bold uppercase text-white">{item.name}</h3>
        <span className="inline-block mt-2 font-body text-sm text-[#C9A84C] uppercase tracking-widest">Explore →</span>
      </div>
    </Link>
  )
}

export default function FeaturedCategories() {
  const ref = useScrollReveal()
  return (
    <section ref={ref} className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="reveal mb-12">
        <div className="gold-rule mb-6" />
        <h2 className="font-display text-5xl md:text-6xl lg:text-[64px] font-bold uppercase text-white leading-[0.95]">Shop By Sport</h2>
      </div>
      <div className="reveal grid grid-cols-1 lg:grid-cols-5 gap-4 min-h-[500px]">
        <Tile item={SPORTS[0]} className="lg:col-span-3 lg:row-span-2 min-h-[300px] lg:min-h-full" />
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Tile item={SPORTS[1]} className="flex-1" />
          <Tile item={SPORTS[2]} className="flex-1" />
        </div>
      </div>
    </section>
  )
}

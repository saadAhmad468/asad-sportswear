import { useState, useEffect } from 'react'
import SportPlaceholder, { getSportFromCategory } from './SportPlaceholder'
import { getFallbackImage } from '../../utils/productImages'

export default function ProductImage({
  src,
  alt,
  category,
  sport,
  className = '',
  aspectClass = 'aspect-[3/4]',
}) {
  const [currentSrc, setCurrentSrc] = useState(src)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [triedFallback, setTriedFallback] = useState(false)
  const sportType = sport || getSportFromCategory(category)

  useEffect(() => {
    setCurrentSrc(src)
    setLoaded(false)
    setFailed(false)
    setTriedFallback(false)
  }, [src])

  const handleError = () => {
    if (!triedFallback && category) {
      setTriedFallback(true)
      setCurrentSrc(getFallbackImage(category))
      setLoaded(false)
      return
    }
    setFailed(true)
  }

  if (!currentSrc || failed) {
    return (
      <div className={`relative overflow-hidden bg-[#1a1a1a] ${aspectClass} ${className}`}>
        <SportPlaceholder sport={sportType} size="lg" label={category?.replace(/-/g, ' ')} />
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-[#1a1a1a] ${aspectClass} ${className}`}>
      {!loaded && <div className="absolute inset-0 img-shimmer z-[1]" aria-hidden />}
      <img
        key={currentSrc}
        src={currentSrc}
        alt={alt || ''}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

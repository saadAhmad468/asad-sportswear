/** Verified Unsplash URLs (404-prone ids removed) */
export const CRICKET_IMAGE =
  'https://images.unsplash.com/photo-1674986778924-7a33c1531443?w=1200&q=80'

export const CRICKET_IMAGE_ALT =
  'https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=1200&q=80'

/** Reliable Unsplash URLs when primary product images fail to load */
export const categoryImageFallback = {
  football: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
  cricket: CRICKET_IMAGE,
  'gym-wear': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  running: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80',
  hoodies: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
  tracksuits: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
  sneakers: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
  accessories: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
}

export function getFallbackImage(category) {
  return categoryImageFallback[category] || categoryImageFallback['gym-wear']
}

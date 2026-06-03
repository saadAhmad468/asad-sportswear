import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { formatPrice, calcDiscount } from '../../utils/format'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../../context/ToastContext'
import ProductImage from '../ui/ProductImage'
import { categories } from '../../data/categories'

const labels = Object.fromEntries(categories.map((c) => [c.id, c.name]))

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()
  const discount = calcDiscount(product.price, product.oldPrice)
  const wished = isInWishlist(product.id)

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 })
    addToast(`${product.title} added to cart`)
  }

  return (
    <article className="reveal card-premium group overflow-hidden" style={{ transitionDelay: `${index * 100}ms` }}>
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden">
          <ProductImage src={product.images?.[0]} alt={product.title} category={product.category} />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-[#C9A84C] text-[#0A0A0A] text-[10px] font-display font-bold px-2 py-1 uppercase">
              -{discount}%
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              toggleWishlist(product)
              addToast(wished ? 'Removed from wishlist' : 'Added to wishlist')
            }}
            className={`absolute top-3 right-3 p-2 border rounded-[2px] ${wished ? 'bg-[#C9A84C] border-[#C9A84C] text-[#0A0A0A]' : 'border-[rgba(201,168,76,0.3)] text-white hover:border-[#C9A84C]'}`}
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="p-4 border-t border-[rgba(201,168,76,0.1)]">
          <p className="font-body text-[10px] uppercase tracking-[0.15em] text-[#C9A84C]">{labels[product.category] || product.category}</p>
          <h3 className="font-display text-base font-bold uppercase text-white mt-1 line-clamp-1 group-hover:text-[#C9A84C] transition-colors">
            {product.title}
          </h3>
          <p className="font-body text-[13px] text-[#888888] mt-1 line-clamp-2 min-h-[2.5rem]">{product.description}</p>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[rgba(201,168,76,0.1)]">
            <span className="font-body text-lg font-medium text-white">{formatPrice(product.price)}</span>
            <button
              onClick={handleAdd}
              type="button"
              className="font-display text-xs uppercase text-[#C9A84C] hover:text-[#E8C97A] transition-colors min-h-[44px] px-2 cursor-pointer"
            >
              Add to cart →
            </button>
          </div>
        </div>
      </Link>
    </article>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import Modal from '../ui/Modal'
import ProductImage from '../ui/ProductImage'
import Button from '../ui/Button'
import { formatPrice, calcDiscount } from '../../utils/format'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function QuickViewModal({ product, isOpen, onClose }) {
  const [size, setSize] = useState(product?.sizes[0] || '')
  const [color, setColor] = useState(product?.colors[0] || '')
  const { addToCart } = useCart()
  const { addToast } = useToast()

  if (!product) return null

  const discount = calcDiscount(product.price, product.oldPrice)

  const handleAdd = () => {
    addToCart(product, { size, color, quantity: 1 })
    addToast('Added to cart')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <div className="grid md:grid-cols-2 gap-8">
        <ProductImage
          src={product.images?.[0]}
          alt={product.title}
          category={product.category}
          aspectClass="aspect-square"
        />
        <div className="space-y-4">
          <p className="text-[#C9A84C] text-sm uppercase tracking-widest">{product.brand}</p>
          <h2 className="font-display text-3xl uppercase">{product.title}</h2>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-white/20'}`}
                />
              ))}
            </div>
            <span className="text-white/50 text-sm">{product.reviews} reviews</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-white/40 line-through">{formatPrice(product.oldPrice)}</span>
                <span className="text-[#C9A84C] text-sm font-bold">-{discount}%</span>
              </>
            )}
          </div>
          <p className="text-white/60 text-sm leading-relaxed">{product.description}</p>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-2">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 text-sm border transition-colors ${
                    size === s ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-white/20 hover:border-white/50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-2">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`px-4 py-2 text-sm border transition-colors ${
                    color === c ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-white/20 hover:border-white/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button onClick={handleAdd} className="flex-1">Add to Cart</Button>
            <Link to={`/product/${product.id}`} onClick={onClose} className="btn-outline flex-1 text-center">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  )
}

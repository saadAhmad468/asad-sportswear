import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Heart, ShoppingBag, Truck, Shield, RotateCcw } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductGallery from '../components/product/ProductGallery'
import ProductCard from '../components/product/ProductCard'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'
import { useProduct } from '../hooks/useProducts'
import { getRelatedProducts } from '../data/products'
import { formatPrice, calcDiscount } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { categories } from '../data/categories'

export default function ProductDetail() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()

  if (loading) return <Loader fullScreen />
  if (error || !product) {
    return (
      <div className="pt-32 text-center py-20">
        <h1 className="font-display text-4xl mb-4">Product Not Found</h1>
        <Link to="/shop" className="btn-primary inline-flex">Back to Shop</Link>
      </div>
    )
  }

  const selectedSize = size || product.sizes[0]
  const selectedColor = color || product.colors[0]
  const discount = calcDiscount(product.price, product.oldPrice)
  const categoryName = categories.find((c) => c.id === product.category)?.name || product.category
  const related = getRelatedProducts(product.id, product.category)
  const wished = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, { size: selectedSize, color: selectedColor, quantity: qty })
    addToast('Added to cart')
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title={product.title} description={product.description} image={product.images[0]} />
      <Breadcrumb
        items={[
          { label: 'Shop', href: '/shop' },
          { label: categoryName, href: `/shop?category=${product.category}` },
          { label: product.title },
        ]}
      />

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        <ProductGallery images={product.images} title={product.title} category={product.category} />

        <div className="space-y-6">
          <div>
            <p className="text-[#C9A84C] text-sm uppercase tracking-widest mb-2">{product.brand}</p>
            <h1 className="font-display text-4xl md:text-5xl uppercase tracking-wide">{product.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-white/20'}`} />
              ))}
            </div>
            <span className="text-white/50">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-white/40 text-xl line-through">{formatPrice(product.oldPrice)}</span>
                <span className="bg-[#C9A84C] text-white text-xs font-bold px-2 py-1">-{discount}%</span>
              </>
            )}
          </div>

          <p className="text-white/60 leading-relaxed">{product.description}</p>

          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-3">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-[48px] px-4 py-2 border text-sm transition-colors ${
                    selectedSize === s ? 'border-[#C9A84C] text-[#C9A84C] bg-[#C9A84C]/10' : 'border-white/20 hover:border-white/50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-3">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`px-4 py-2 border text-sm transition-colors ${
                    selectedColor === c ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-white/20 hover:border-white/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-3">Quantity</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 border border-white/20 hover:border-[#C9A84C]">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="w-10 h-10 border border-white/20 hover:border-[#C9A84C]">+</button>
              <span className="text-white/40 text-sm">{product.stock} in stock</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button onClick={handleAddToCart} className="flex-1">
              <ShoppingBag className="w-4 h-4" /> Add to Cart
            </Button>
            <button
              onClick={() => {
                toggleWishlist(product)
                addToast(wished ? 'Removed from wishlist' : 'Added to wishlist')
              }}
              className={`px-6 py-3 border flex items-center justify-center gap-2 transition-colors ${
                wished ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-white/20 hover:border-[#C9A84C]'
              }`}
            >
              <Heart className={`w-5 h-5 ${wished ? 'fill-current' : ''}`} />
              Wishlist
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
            {[
              { icon: Truck, text: 'Free shipping over PKR 5000' },
              { icon: Shield, text: 'Authentic guarantee' },
              { icon: RotateCcw, text: '30-day returns' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="text-center">
                <Icon className="w-5 h-5 text-[#C9A84C] mx-auto mb-2" />
                <p className="text-white/40 text-xs">{text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="text-xs uppercase tracking-wider px-3 py-1 border border-white/10 text-white/50">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="section-title mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

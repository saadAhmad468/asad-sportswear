import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { products } from '../data/products'
import { formatPrice } from '../utils/format'

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { addToast } = useToast()

  const handleAddToCart = (item) => {
    const product = products.find((p) => p.id === item.id)
    if (product) {
      addToCart(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 })
      addToast('Added to cart')
    }
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="Wishlist" />
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <h1 className="section-title mb-10">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 glass">
          <Heart className="w-20 h-20 text-white/20 mx-auto mb-6" />
          <p className="text-white/50 text-lg mb-6">Your wishlist is empty</p>
          <Link to="/shop"><Button>Browse Products</Button></Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div key={item.id} className="glass p-4 flex gap-4">
              <Link to={`/product/${item.id}`}>
                <img src={item.image} alt={item.title} className="w-24 h-28 object-cover" />
              </Link>
              <div className="flex-1">
                <Link to={`/product/${item.id}`} className="font-medium hover:text-[#C9A84C]">{item.title}</Link>
                <p className="text-[#C9A84C] font-semibold mt-2">{formatPrice(item.price)}</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => handleAddToCart(item)} className="btn-primary text-xs px-3 py-2">
                    <ShoppingBag className="w-3 h-3" />
                  </button>
                  <button onClick={() => removeFromWishlist(item.id)} className="btn-outline text-xs px-3 py-2">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

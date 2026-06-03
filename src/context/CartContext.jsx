import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

const loadCart = () => {
  try {
    const saved = localStorage.getItem('aurex_cart')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(
        (i) =>
          i.id === action.payload.id &&
          i.size === action.payload.size &&
          i.color === action.payload.color
      )
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        )
      }
      return [...state, action.payload]
    }
    case 'REMOVE':
      return state.filter((i) => i.cartId !== action.payload)
    case 'UPDATE_QTY':
      return state.map((i) =>
        i.cartId === action.payload.cartId ? { ...i, quantity: action.payload.quantity } : i
      )
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart)

  useEffect(() => {
    localStorage.setItem('aurex_cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product, { size, color, quantity = 1 }) => {
    dispatch({
      type: 'ADD',
      payload: {
        cartId: `${product.id}-${size}-${color}-${Date.now()}`,
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0],
        size,
        color,
        quantity,
        stock: product.stock,
      },
    })
  }

  const removeFromCart = (cartId) => dispatch({ type: 'REMOVE', payload: cartId })

  const updateQuantity = (cartId, quantity) => {
    if (quantity < 1) return
    dispatch({ type: 'UPDATE_QTY', payload: { cartId, quantity } })
  }

  const clearCart = () => dispatch({ type: 'CLEAR' })

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const cartTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

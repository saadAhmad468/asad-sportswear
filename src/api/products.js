import { products } from '../data/products'
import { apiClient } from './client'

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

export async function fetchProducts() {
  if (USE_MOCK) {
    return Promise.resolve(products)
  }
  return apiClient('/products')
}

export async function fetchProductById(id) {
  if (USE_MOCK) {
    const product = products.find((p) => p.id === Number(id))
    if (!product) throw new Error('Product not found')
    return Promise.resolve(product)
  }
  return apiClient(`/products/${id}`)
}

export async function fetchProductsByCategory(category) {
  if (USE_MOCK) {
    return Promise.resolve(
      category === 'all' ? products : products.filter((p) => p.category === category)
    )
  }
  return apiClient(`/products?category=${category}`)
}

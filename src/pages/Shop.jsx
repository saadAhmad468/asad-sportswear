import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Grid3X3, LayoutGrid } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductCard from '../components/product/ProductCard'
import Loader from '../components/ui/Loader'
import { useProducts } from '../hooks/useProducts'
import { filterProducts, sortProducts } from '../utils/filters'
import { categories } from '../data/categories'
import { useDebounce } from '../hooks/useDebounce'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { products, loading } = useProducts()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const [gridCols, setGridCols] = useState(4)
  const debouncedSearch = useDebounce(search)

  const category = searchParams.get('category') || 'all'
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''

  useEffect(() => {
    const q = searchParams.get('search')
    if (q) setSearch(q)
  }, [searchParams])

  const filtered = useMemo(() => {
    const result = filterProducts(products, {
      category: category === 'all' ? null : category,
      search: debouncedSearch,
      minPrice,
      maxPrice,
    })
    return sortProducts(result, sortBy)
  }, [products, category, debouncedSearch, minPrice, maxPrice, sortBy])

  const setCategory = (cat) => {
    const params = new URLSearchParams(searchParams)
    if (cat === 'all') params.delete('category')
    else params.set('category', cat)
    setSearchParams(params)
  }

  if (loading) return <Loader fullScreen />

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="Shop" description="Browse premium sportswear, gym wear, football kits, sneakers and more." />
      <Breadcrumb items={[{ label: 'Shop' }]} />

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className={`lg:w-64 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="glass p-6 space-y-6 sticky top-28">
            <h3 className="font-display text-xl uppercase tracking-wide">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setCategory('all')}
                  className={`text-sm w-full text-left py-2 transition-colors ${category === 'all' ? 'text-[#e10600]' : 'text-white/60 hover:text-white'}`}
                >
                  All Products
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => setCategory(cat.id)}
                    className={`text-sm w-full text-left py-2 transition-colors ${category === cat.id ? 'text-[#e10600]' : 'text-white/60 hover:text-white'}`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>

            <div>
              <h3 className="font-display text-xl uppercase tracking-wide mb-4">Price Range</h3>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => {
                    const params = new URLSearchParams(searchParams)
                    if (e.target.value) params.set('minPrice', e.target.value)
                    else params.delete('minPrice')
                    setSearchParams(params)
                  }}
                  className="input-field text-sm"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => {
                    const params = new URLSearchParams(searchParams)
                    if (e.target.value) params.set('maxPrice', e.target.value)
                    else params.delete('maxPrice')
                    setSearchParams(params)
                  }}
                  className="input-field text-sm"
                />
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="input-field flex-1"
            />
            <div className="flex gap-2">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field w-auto min-w-[160px]">
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name A-Z</option>
              </select>
              <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden p-3 border border-white/10 hover:border-[#e10600]">
                <SlidersHorizontal className="w-5 h-5" />
              </button>
              <button onClick={() => setGridCols(gridCols === 4 ? 3 : 4)} className="hidden md:block p-3 border border-white/10 hover:border-[#e10600]">
                {gridCols === 4 ? <LayoutGrid className="w-5 h-5" /> : <Grid3X3 className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <p className="text-white/40 text-sm mb-6">{filtered.length} products found</p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/50 text-lg">No products match your filters.</p>
            </div>
          ) : (
            <div className={`grid grid-cols-2 md:grid-cols-3 ${gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4 md:gap-6`}>
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

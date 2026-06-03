import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import ProductCard from '../components/product/ProductCard'
import Loader from '../components/ui/Loader'
import { useProducts } from '../hooks/useProducts'
import { filterProducts, sortProducts } from '../utils/filters'
import { categories } from '../data/categories'
import { useDebounce } from '../hooks/useDebounce'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { products, loading } = useProducts()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const debouncedSearch = useDebounce(search)
  const gridRef = useScrollReveal()

  const category = searchParams.get('category') || 'all'
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''

  useEffect(() => {
    const q = searchParams.get('search')
    if (q) setSearch(q)
  }, [searchParams])

  const filtered = useMemo(() => {
    return sortProducts(
      filterProducts(products, {
        category: category === 'all' ? null : category,
        search: debouncedSearch,
        minPrice,
        maxPrice,
      }),
      sortBy
    )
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
      <SEO title="Shop" />
      <Breadcrumb items={[{ label: 'Shop' }]} />
      <div className="gold-rule mb-6" />
      <h1 className="section-title mb-10">Shop Collection</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="card-premium p-6 sticky top-28 space-y-6">
            <h3 className="font-display font-bold uppercase">Categories</h3>
            <ul className="space-y-2 font-body text-sm">
              <li><button onClick={() => setCategory('all')} className={`w-full text-left py-2 ${category === 'all' ? 'text-[#C9A84C]' : 'text-[#888888] hover:text-white'}`}>All</button></li>
              {categories.map((c) => (
                <li key={c.id}><button onClick={() => setCategory(c.id)} className={`w-full text-left py-2 ${category === c.id ? 'text-[#C9A84C]' : 'text-[#888888] hover:text-white'}`}>{c.name}</button></li>
              ))}
            </ul>
            <div className="h-px bg-[rgba(201,168,76,0.15)]" />
            <div className="flex gap-2">
              <input type="number" placeholder="Min" value={minPrice} onChange={(e) => { const p = new URLSearchParams(searchParams); e.target.value ? p.set('minPrice', e.target.value) : p.delete('minPrice'); setSearchParams(p) }} className="input-field text-sm" />
              <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => { const p = new URLSearchParams(searchParams); e.target.value ? p.set('maxPrice', e.target.value) : p.delete('maxPrice'); setSearchParams(p) }} className="input-field text-sm" />
            </div>
          </div>
        </aside>

        <div className="flex-1" ref={gridRef}>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="input-field flex-1 min-h-[44px]" />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field min-h-[44px] w-auto">
              <option value="newest">Newest</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="rating">Top Rated</option>
            </select>
            <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden p-3 border border-[rgba(201,168,76,0.2)] min-h-[44px]"><SlidersHorizontal className="w-5 h-5" /></button>
          </div>
          <p className="font-body text-[#888888] text-sm mb-6">{filtered.length} products</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

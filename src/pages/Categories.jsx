import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import { categories } from '../data/categories'

export default function Categories() {
  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="Categories" description="Browse sportswear by category — gym wear, football, cricket, running, and more." />
      <Breadcrumb items={[{ label: 'Categories' }]} />

      <div className="mb-12">
        <p className="text-[#C9A84C] text-sm uppercase tracking-[0.3em] mb-2">Explore</p>
        <h1 className="section-title">All Categories</h1>
        <p className="text-white/50 mt-4 max-w-xl">Find the perfect gear for your sport. From training essentials to match-day kits.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <Link to={`/shop?category=${cat.id}`} className="group relative block aspect-[16/9] overflow-hidden">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
                <h2 className="font-display text-4xl md:text-5xl uppercase tracking-wide group-hover:text-[#C9A84C] transition-colors">
                  {cat.name}
                </h2>
                <p className="text-white/50 mt-2 max-w-sm">{cat.description}</p>
                <span className="inline-flex items-center gap-2 text-[#C9A84C] text-sm uppercase tracking-widest mt-4 font-semibold">
                  {cat.productCount}+ Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

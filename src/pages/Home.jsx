import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import HeroSection from '../components/home/HeroSection'
import CategoryCard from '../components/home/CategoryCard'
import ProductCard from '../components/product/ProductCard'
import ReviewCard from '../components/home/ReviewCard'
import NewsletterSection from '../components/home/NewsletterSection'
import { homeCategories } from '../data/categories'
import { getTrendingProducts } from '../data/products'
import { brands } from '../data/brands'
import { testimonials } from '../data/testimonials'

export default function Home() {
  const trending = getTrendingProducts()

  const galleryImages = [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80',
    'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80',
  ]

  return (
    <>
      <SEO />
      <HeroSection />

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#e10600] text-sm uppercase tracking-[0.3em] mb-2">Collections</p>
            <h2 className="section-title">Shop By Category</h2>
          </div>
          <Link to="/categories" className="hidden md:flex items-center gap-2 text-white/60 hover:text-[#e10600] transition-colors text-sm uppercase tracking-widest">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {homeCategories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#e10600] text-sm uppercase tracking-[0.3em] mb-2">Hot Right Now</p>
            <h2 className="section-title">Trending Products</h2>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-white/60 hover:text-[#e10600] transition-colors text-sm uppercase tracking-widest">
            Shop All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {trending.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      <section className="py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-white/40 text-sm uppercase tracking-[0.3em] mb-10">Trusted Brands</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {brands.map((brand) => (
              <motion.div
                key={brand.id}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              >
                <img src={brand.logo} alt={brand.name} className="h-12 w-auto object-contain" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1920&q=80"
          alt="Sale banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto text-center px-4"
        >
          <span className="inline-block bg-[#e10600] text-white text-xs font-bold px-4 py-1 uppercase tracking-widest mb-6">
            Limited Time
          </span>
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-4">
            Up To <span className="text-[#e10600]">40% Off</span>
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-lg mx-auto">
            Season-end clearance on selected gym wear, hoodies, and sneakers. Don&apos;t miss out.
          </p>
          <Link to="/shop" className="btn-primary inline-flex">
            Shop Sale <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#e10600] text-sm uppercase tracking-[0.3em] mb-2">Reviews</p>
          <h2 className="section-title">What Athletes Say</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <ReviewCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </section>

      <NewsletterSection />

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[#e10600] text-sm uppercase tracking-[0.3em] mb-2">@asadsportswear</p>
          <h2 className="section-title">Follow The Movement</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="aspect-square overflow-hidden group cursor-pointer"
            >
              <img
                src={img}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-80"
              />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}

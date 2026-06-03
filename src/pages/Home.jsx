import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import HeroSection from '../components/home/HeroSection'
import Marquee from '../components/home/Marquee'
import FeaturedCategories from '../components/home/FeaturedCategories'
import StatsSection from '../components/home/StatsSection'
import ProductCard from '../components/product/ProductCard'
import ReviewCard from '../components/home/ReviewCard'
import NewsletterSection from '../components/home/NewsletterSection'
import { getTrendingProducts } from '../data/products'
import { testimonials } from '../data/testimonials'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Home() {
  const trending = getTrendingProducts()
  const productsRef = useScrollReveal()
  const reviewsRef = useScrollReveal()

  return (
    <>
      <SEO />
      <HeroSection />
      <Marquee />
      <FeaturedCategories />
      <StatsSection />

      <section ref={productsRef} className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="gold-rule mb-6" />
            <p className="section-overline mb-3">Performance Gear</p>
            <h2 className="section-title">Trending Now</h2>
          </div>
          <Link to="/shop" className="footer-link inline-flex items-center gap-2 text-[#C9A84C] text-sm uppercase tracking-widest">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trending.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      <section className="relative py-24 overflow-hidden border-y border-[rgba(201,168,76,0.15)]">
        <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pl-[8%] py-8">
          <p className="section-overline mb-4">Team Orders</p>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase text-white max-w-2xl leading-[0.95]">
            Custom Kits For Your <span className="text-[#C9A84C]">Squad</span>
          </h2>
          <p className="font-body text-[#BBBBBB] mt-6 max-w-md">Bulk orders with name printing and fast turnaround.</p>
          <Link to="/contact" className="btn-primary inline-flex mt-8 min-h-[44px] items-center gap-2">
            Request Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section ref={reviewsRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="reveal text-center mb-12">
          <div className="gold-rule mx-auto mb-6" />
          <p className="section-overline mb-3">Testimonials</p>
          <h2 className="section-title">Trusted By Teams</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <ReviewCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </>
  )
}

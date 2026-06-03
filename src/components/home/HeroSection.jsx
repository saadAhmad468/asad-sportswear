import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const stagger = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.2) 100%)' }} />
      </div>

      <div className="relative w-full pl-[8%] pr-4 pt-28 pb-24 max-w-4xl">
        <motion.p custom={0} variants={stagger} initial="hidden" animate="show" className="section-overline mb-6">
          New Collection 2025
        </motion.p>
        <motion.h1
          custom={1}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="font-display font-black uppercase text-white leading-[0.9] text-[44px] sm:text-[64px] md:text-[96px] lg:text-[120px]"
        >
          Built
          <br />
          <span className="text-[#C9A84C]">To Win</span>
        </motion.h1>
        <motion.p
          custom={2}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="font-body text-lg text-[#BBBBBB] max-w-[480px] mt-8 leading-relaxed"
        >
          Premium team kits, custom jerseys, and match-day gear for football, cricket, and elite athletics.
        </motion.p>
        <motion.div custom={3} variants={stagger} initial="hidden" animate="show" className="flex flex-wrap gap-4 mt-10">
          <Link to="/shop" className="btn-primary min-h-[44px] inline-flex items-center gap-2">
            Shop Collection <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/categories" className="btn-secondary min-h-[44px] inline-flex items-center">
            View Lookbook
          </Link>
        </motion.div>
        <motion.div
          custom={4}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-4 md:gap-0 mt-14 font-body text-xs text-[#888888] uppercase tracking-widest"
        >
          <span className="md:pr-6">500+ Teams Equipped</span>
          <span className="hidden md:block w-px h-4 bg-[rgba(201,168,76,0.4)]" />
          <span className="md:px-6">15+ Sports</span>
          <span className="hidden md:block w-px h-4 bg-[rgba(201,168,76,0.4)]" />
          <span className="md:pl-6">Free Shipping</span>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A84C]" />
    </section>
  )
}

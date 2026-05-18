import { motion } from 'framer-motion'
import { Target, Users, Award, Zap } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'

const values = [
  { icon: Target, title: 'Performance First', desc: 'Every product is engineered for athletes who push limits.' },
  { icon: Users, title: 'Community Driven', desc: 'Built with feedback from 5,000+ athletes across Pakistan.' },
  { icon: Award, title: 'Premium Quality', desc: 'Materials and construction that rival global sportswear brands.' },
  { icon: Zap, title: 'Innovation', desc: 'Constantly evolving designs with the latest fabric technology.' },
]

export default function About() {
  return (
    <div>
      <SEO title="About Us" description="Learn about ASAD SPORTSWEAR — our mission, values, and commitment to athletes." />
      <section className="relative pt-32 pb-20 min-h-[50vh] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80"
          alt="Gym"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative max-w-7xl mx-auto px-4 w-full">
          <Breadcrumb items={[{ label: 'About Us' }]} />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-8xl uppercase mt-8"
          >
            Born To <span className="text-[#e10600]">Perform</span>
          </motion.h1>
        </div>
      </section>

      <section className="py-20 px-4 max-w-4xl mx-auto text-center">
        <p className="text-white/60 text-lg leading-relaxed">
          ASAD SPORTSWEAR was founded with a single mission: to deliver world-class athletic apparel
          accessible to every athlete in Pakistan. From local football clubs to gym enthusiasts, we equip
          those who refuse to settle for ordinary.
        </p>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
            alt="Training"
            className="w-full aspect-[4/3] object-cover"
            loading="lazy"
          />
          <div>
            <h2 className="section-title mb-6">Our Story</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              What started as a passion project in Lahore has grown into a trusted name for sportswear
              across the country. We combine international design standards with local understanding
              of what athletes need.
            </p>
            <p className="text-white/60 leading-relaxed">
              Today, ASAD SPORTSWEAR offers over 30 products spanning gym wear, football kits, cricket
              gear, running apparel, sneakers, and fitness accessories — all crafted for performance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-[#0a0a0a] border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-16">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <v.icon className="w-10 h-10 text-[#e10600] mx-auto mb-4" />
                <h3 className="font-display text-xl uppercase mb-2">{v.title}</h3>
                <p className="text-white/50 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

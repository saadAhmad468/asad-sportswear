import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function ReviewCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass p-8 h-full flex flex-col"
    >
      <Quote className="w-8 h-8 text-[#e10600] mb-4" />
      <p className="text-white/70 leading-relaxed flex-1 mb-6">&ldquo;{testimonial.text}&rdquo;</p>
      <div className="flex items-center gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#e10600] text-[#e10600]" />
        ))}
      </div>
      <div className="flex items-center gap-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-semibold">{testimonial.name}</p>
          <p className="text-white/40 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

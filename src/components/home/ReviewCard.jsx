import { Star, Quote } from 'lucide-react'

export default function ReviewCard({ testimonial, index = 0 }) {
  return (
    <article className="reveal card-premium p-8 flex flex-col h-full" style={{ transitionDelay: `${index * 100}ms` }}>
      <Quote className="w-8 h-8 text-[#C9A84C] mb-4" strokeWidth={1.5} />
      <p className="font-body text-[#BBBBBB] text-sm flex-1 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
      <div className="flex gap-1 my-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" />
        ))}
      </div>
      <div className="flex items-center gap-4 pt-4 border-t border-[rgba(201,168,76,0.15)]">
        <img src={testimonial.avatar} alt="" className="w-12 h-12 object-cover rounded-[2px] border border-[rgba(201,168,76,0.3)]" loading="lazy" />
        <div>
          <p className="font-display text-sm font-bold uppercase">{testimonial.name}</p>
          <p className="font-body text-xs text-[#888888]">{testimonial.role}</p>
        </div>
      </div>
    </article>
  )
}

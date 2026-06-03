import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 500, suffix: '+', label: 'Teams Outfitted' },
  { value: 50000, suffix: '+', label: 'Jerseys Delivered' },
  { value: 15, suffix: '+', label: 'Sports Covered' },
  { value: 4.9, suffix: '★', label: 'Customer Rating', decimal: true },
]

function Counter({ end, suffix, decimal, active }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const dur = 2000
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setN(decimal ? Math.round(end * e * 10) / 10 : Math.floor(end * e))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [active, end, decimal])
  return (
    <span className="font-display text-5xl md:text-6xl lg:text-[64px] font-bold text-[#C9A84C] uppercase leading-none">
      {decimal ? n.toFixed(1) : n.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-[#0D0D0D] py-16 md:py-20 border-y border-[rgba(201,168,76,0.15)]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[rgba(201,168,76,0.25)]">
        {STATS.map((s, i) => (
          <div key={s.label} className={`text-center px-4 ${i >= 2 ? 'pt-8 lg:pt-0 border-t lg:border-t-0 border-[rgba(201,168,76,0.15)]' : ''}`}>
            <Counter end={s.value} suffix={s.suffix} decimal={s.decimal} active={active} />
            <p className="font-body text-[13px] uppercase tracking-[0.1em] text-[#888888] mt-3">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

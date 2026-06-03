import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setEnabled(mq.matches)
    const fn = (e) => setEnabled(e.matches)
    mq.addEventListener('change', fn)
    if (!mq.matches) return () => mq.removeEventListener('change', fn)

    document.body.classList.add('custom-cursor-active')
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const tick = () => {
      cx += (tx - cx) * 0.15
      cy += (ty - cy) * 0.15
      setPos({ x: cx, y: cy })
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
      mq.removeEventListener('change', fn)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#C9A84C] pointer-events-none z-[9999] mix-blend-difference"
      style={{ transform: `translate(${pos.x - 6}px, ${pos.y - 6}px)`, opacity: visible ? 1 : 0 }}
      aria-hidden
    />
  )
}

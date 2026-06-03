const TEXT =
  'FREE SHIPPING ON TEAM ORDERS  ✦  OFFICIAL KIT SUPPLIER  ✦  CUSTOM JERSEY PRINTING  ✦  NEW SEASON COLLECTION  ✦  '

export default function Marquee() {
  const content = TEXT.repeat(4)
  return (
    <div className="w-full h-10 bg-[#C9A84C] overflow-hidden flex items-center">
      <div className="marquee-track flex whitespace-nowrap min-w-max">
        <span className="font-display text-sm font-bold uppercase tracking-[0.1em] text-[#0A0A0A] px-4">{content}</span>
        <span className="font-display text-sm font-bold uppercase tracking-[0.1em] text-[#0A0A0A] px-4" aria-hidden>
          {content}
        </span>
      </div>
    </div>
  )
}

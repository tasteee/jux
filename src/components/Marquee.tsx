export function Marquee({ text }: { text: string }) {
  const items = Array.from({ length: 8 }, () => text)

  return (
    <div className="relative flex overflow-hidden border-y border-paper/10 py-5">
      <div className="flex shrink-0 animate-marquee gap-8 whitespace-nowrap pr-8">
        {items.map((t, i) => (
          <span key={i} className="font-display text-2xl text-paper/45 md:text-3xl">
            {t} <span className="text-brand-400">&middot;</span>
          </span>
        ))}
      </div>
      <div className="flex shrink-0 animate-marquee gap-8 whitespace-nowrap pr-8" aria-hidden>
        {items.map((t, i) => (
          <span key={i} className="font-display text-2xl text-paper/45 md:text-3xl">
            {t} <span className="text-brand-400">&middot;</span>
          </span>
        ))}
      </div>
    </div>
  )
}

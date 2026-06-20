import { useSiteText } from '../content/useSiteText'

export function Footer() {
  const brand = useSiteText('nav.brand')
  const copyName = useSiteText('footer.copyName')

  return (
    <footer className="bg-ink px-6 py-10 text-paper/40 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs sm:flex-row">
        <span className="font-display text-base text-paper/70">
          {brand}<span className="text-brand-400">.</span>
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-paper/70">Instagram</a>
          <a href="#" className="hover:text-paper/70">Pinterest</a>
        </div>
        <span>&copy; {new Date().getFullYear()} {copyName}</span>
      </div>
    </footer>
  )
}

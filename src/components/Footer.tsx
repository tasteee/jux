import { useConvexAuth } from 'convex/react'
import { useSiteText } from '../content/useSiteText'

export function Footer() {
  const brand = useSiteText('nav.brand')
  const copyName = useSiteText('footer.copyName')
  const { isAuthenticated } = useConvexAuth()

  return (
    <footer id="site-footer" className="scroll-mt-20 bg-ink px-6 py-10 text-paper/60 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm sm:flex-row">
        <span className="font-display text-base text-paper/85">
          {brand}<span className="text-brand-400">.</span>
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-paper/85">Instagram</a>
          <a href="#" className="hover:text-paper/85">Pinterest</a>
          {isAuthenticated ? (
            <a href="/dashboard" className="hover:text-paper/85">Dashboard</a>
          ) : (
            <a href="/sign-in" className="hover:text-paper/85">Log in</a>
          )}
        </div>
        <span>&copy; {new Date().getFullYear()} {copyName}</span>
      </div>
    </footer>
  )
}

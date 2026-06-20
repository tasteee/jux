import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { useConvexAuth } from 'convex/react'
import { useAuthActions } from '@convex-dev/auth/react'

const LINKS = [
  { to: '/dashboard', label: 'Appointments', end: true },
  { to: '/dashboard/clients', label: 'Clients', end: false },
  { to: '/dashboard/site', label: 'Site', end: false },
]

export function DashboardLayout() {
  const { isAuthenticated, isLoading } = useConvexAuth()
  const { signOut } = useAuthActions()

  if (isLoading) return null
  if (!isAuthenticated) return <Navigate to="/sign-in" replace />

  return (
    <div className="flex min-h-screen bg-paper text-ink">
      <aside className="flex w-56 flex-col justify-between border-r border-ink/10 bg-ink px-6 py-8 text-paper">
        <div>
          <p className="mb-10 font-display text-2xl tracking-tightest">Studio</p>
          <nav className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded px-3 py-2 text-sm transition-colors ${
                    isActive ? 'bg-brand-600 text-paper' : 'text-paper/60 hover:bg-paper/5 hover:text-paper'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <button
          onClick={() => signOut()}
          className="text-left text-xs uppercase tracking-[0.2em] text-paper/40 transition-colors hover:text-paper"
        >
          Sign out
        </button>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}

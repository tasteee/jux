import { useState } from 'react'
import { Link, NavLink, Navigate, Outlet } from 'react-router-dom'
import { useConvexAuth } from 'convex/react'
import { useAuthActions } from '@convex-dev/auth/react'
import { useDashboardTheme } from '../content/useSiteTheme'

const LINKS = [
  { to: '/dashboard', label: 'Appointments', icon: '📅', end: true },
  { to: '/dashboard/clients', label: 'Clients', icon: '👥', end: false },
]

const STORAGE_KEY = 'dashboard.sidebar.collapsed'

export function DashboardLayout() {
  const { isAuthenticated, isLoading } = useConvexAuth()
  const { signOut } = useAuthActions()
  useDashboardTheme()

  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem(STORAGE_KEY) === '1',
  )
  const toggle = () => {
    setCollapsed((c) => {
      const next = !c
      localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      return next
    })
  }

  if (isLoading) return null
  if (!isAuthenticated) return <Navigate to="/sign-in" replace />

  return (
    <div className="flex min-h-screen bg-paper text-ink">
      <aside
        className={`sticky top-0 flex h-screen flex-none flex-col justify-between border-r border-ink/15 bg-paper-soft py-6 transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          collapsed ? 'w-[68px] px-2' : 'w-60 px-4'
        }`}
      >
        <div>
          <div
            className={`flex items-center pb-8 ${
              collapsed ? 'justify-center px-0' : 'justify-between px-2'
            }`}
          >
            {!collapsed && (
              <div className="flex items-center gap-2.5">
                <span className="h-6 w-6 flex-none rounded-md bg-brand-500" />
                <span className="font-display text-xl tracking-tightest">Studio</span>
              </div>
            )}
            <button
              onClick={toggle}
              className="ui-icon-btn h-8 w-8 text-ink/55"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? '»' : '«'}
            </button>
          </div>

          {!collapsed && (
            <p className="px-2 pb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/35">
              Manage
            </p>
          )}
          <nav className="flex flex-col gap-0.5">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                title={collapsed ? link.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors ${
                    collapsed ? 'justify-center px-0' : ''
                  } ${
                    isActive
                      ? 'border-ink/15 bg-white font-medium text-ink'
                      : 'border-transparent text-ink/60 hover:bg-ink/[0.05] hover:text-ink'
                  }`
                }
              >
                {({ isActive }) =>
                  collapsed ? (
                    <span className="text-base leading-none">{link.icon}</span>
                  ) : (
                    <>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isActive ? 'bg-brand-500' : 'bg-ink/20'
                        }`}
                      />
                      {link.label}
                    </>
                  )
                }
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-ink/15 pt-4">
          <Link
            to="/"
            title={collapsed ? 'Back to site' : undefined}
            className={`flex items-center gap-2.5 rounded-lg border border-transparent px-3 py-2 text-sm text-ink/60 transition-colors hover:bg-ink/[0.05] hover:text-ink ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            {collapsed ? (
              <span className="text-base leading-none">↩</span>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
                Back to site
              </>
            )}
          </Link>
          <button
            onClick={() => signOut()}
            title={collapsed ? 'Sign out' : undefined}
            className={`flex items-center gap-2.5 rounded-lg border border-transparent px-3 py-2 text-sm text-ink/60 transition-colors hover:bg-ink/[0.05] hover:text-ink ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            {collapsed ? (
              <span className="text-base leading-none">⎋</span>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
                Sign out
              </>
            )}
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}

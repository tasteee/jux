import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthActions } from '@convex-dev/auth/react'
import { useConvexAuth } from 'convex/react'
import { Navigate } from 'react-router-dom'
import { useSiteTheme } from '../content/useSiteTheme'

export function SignIn() {
  const { signIn } = useAuthActions()
  const { isAuthenticated, isLoading } = useConvexAuth()
  const navigate = useNavigate()
  useSiteTheme()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!isLoading && isAuthenticated) return <Navigate to="/dashboard" replace />

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await signIn('password', { email, password, flow: 'signIn' })
      navigate('/dashboard')
    } catch {
      setError('Incorrect email or password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="h-6 w-6 rounded-md bg-brand-500" />
          <span className="font-display text-xl tracking-tightest">Studio</span>
        </div>

        <div className="ui-card p-8">
          <p className="ui-eyebrow">Studio access</p>
          <h1 className="mt-2 mb-7 font-display text-3xl tracking-tightest">Sign in</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="ui-label">Email</span>
              <input
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ui-field"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="ui-label">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="ui-field"
              />
            </label>

            {error && (
              <p className="rounded-lg border border-brand-500/30 bg-brand-100/40 px-3 py-2 text-sm text-brand-700">
                {error}
              </p>
            )}

            <button type="submit" disabled={submitting} className="ui-btn-primary mt-2 w-full">
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

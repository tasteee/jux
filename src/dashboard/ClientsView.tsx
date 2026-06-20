import { useState } from 'react'
import { useQuery } from 'convex/react'
import { Link } from 'react-router-dom'
import { api } from '../../convex/_generated/api'

export function ClientsView() {
  const clients = useQuery(api.clients.list)
  const [filter, setFilter] = useState('')

  const filtered = clients?.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.email?.toLowerCase().includes(filter.toLowerCase()) ||
    c.phone?.toLowerCase().includes(filter.toLowerCase()),
  )

  return (
    <div className="px-10 py-8">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="ui-eyebrow">Clients</p>
          <h1 className="mt-1.5 font-display text-3xl tracking-tightest">Client list</h1>
          <p className="mt-1 text-sm text-ink/45">
            {clients ? `${clients.length} ${clients.length === 1 ? 'client' : 'clients'}` : '—'}
          </p>
        </div>
        <Link to="/dashboard/clients/new" className="ui-btn-primary">
          Add client
        </Link>
      </div>

      <div className="relative mb-5 max-w-sm">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-ink/30">⌕</span>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search by name, email, or phone…"
          className="ui-field pl-9"
        />
      </div>

      <div className="ui-card overflow-hidden">
        {filtered?.length === 0 && (
          <p className="px-6 py-12 text-center text-sm text-ink/40">No clients found.</p>
        )}
        {filtered?.map((client) => (
          <Link
            key={client._id}
            to={`/dashboard/clients/${client._id}`}
            className="group flex items-center justify-between border-b border-ink/12 px-6 py-4 transition-colors last:border-b-0 hover:bg-ink/[0.03]"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-ink/15 bg-paper-soft font-display text-sm text-ink/70">
                {client.name.trim().charAt(0).toUpperCase() || '?'}
              </span>
              <div>
                <p className="font-medium text-ink">{client.name}</p>
                <p className="text-xs text-ink/45">{client.email || client.phone || '—'}</p>
              </div>
            </div>
            <span className="text-ink/25 transition-colors group-hover:text-brand-500">→</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

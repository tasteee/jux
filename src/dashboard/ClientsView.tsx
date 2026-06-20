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
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Clients</p>
          <h1 className="font-display text-3xl tracking-tightest">Client list</h1>
        </div>
        <Link
          to="/dashboard/clients/new"
          className="bg-brand-500 px-5 py-2.5 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600"
        >
          Add client
        </Link>
      </div>

      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter by name, email, or phone…"
        className="mb-6 w-full max-w-sm border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
      />

      <div className="border border-ink/10 bg-white">
        {filtered?.length === 0 && <p className="p-6 text-sm text-ink/40">No clients found.</p>}
        {filtered?.map((client) => (
          <Link
            key={client._id}
            to={`/dashboard/clients/${client._id}`}
            className="flex items-center justify-between border-b border-ink/5 px-6 py-4 transition-colors last:border-b-0 hover:bg-brand-500/5"
          >
            <div>
              <p className="font-display text-lg">{client.name}</p>
              <p className="text-xs text-ink/40">{client.email || client.phone || '—'}</p>
            </div>
            <span className="text-ink/30">→</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

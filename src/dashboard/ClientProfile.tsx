import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { format } from 'date-fns'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'
import { NotesEditor } from './NotesEditor'

const FIELD_GROUPS: Array<{ label: string; key: string; type?: string; full?: boolean }> = [
  { label: 'Full name', key: 'name' },
  { label: 'Email', key: 'email', type: 'email' },
  { label: 'Phone', key: 'phone', type: 'tel' },
  { label: 'Date of birth', key: 'dateOfBirth', type: 'date' },
  { label: 'Referral source', key: 'referralSource' },
  { label: 'Skin type', key: 'skinType' },
  { label: 'Skin concerns', key: 'skinConcerns', full: true },
  { label: 'Allergies', key: 'allergies', full: true },
  { label: 'Current products', key: 'currentProducts', full: true },
  { label: 'Medical conditions', key: 'medicalConditions', full: true },
  { label: 'Intake notes', key: 'intakeNotes', full: true },
]

export function ClientProfile() {
  const { id } = useParams<{ id: string }>()
  const clientId = id as Id<'clients'>
  const client = useQuery(api.clients.get, { id: clientId })
  const appointments = useQuery(api.appointments.listByClient, { clientId })
  const update = useMutation(api.clients.update)
  const remove = useMutation(api.clients.remove)
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [fields, setFields] = useState<Record<string, string>>({})

  if (client === undefined || appointments === undefined) return null
  if (client === null) return <div className="p-8 text-sm text-ink/40">Client not found.</div>

  const currentClient = client

  function startEditing() {
    setFields({
      name: currentClient.name,
      email: currentClient.email ?? '',
      phone: currentClient.phone ?? '',
      dateOfBirth: currentClient.dateOfBirth ?? '',
      referralSource: currentClient.referralSource ?? '',
      skinType: currentClient.skinType ?? '',
      skinConcerns: currentClient.skinConcerns ?? '',
      allergies: currentClient.allergies ?? '',
      currentProducts: currentClient.currentProducts ?? '',
      medicalConditions: currentClient.medicalConditions ?? '',
      intakeNotes: currentClient.intakeNotes ?? '',
    })
    setEditing(true)
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault()
    await update({
      id: clientId,
      name: fields.name.trim(),
      email: fields.email || undefined,
      phone: fields.phone || undefined,
      dateOfBirth: fields.dateOfBirth || undefined,
      referralSource: fields.referralSource || undefined,
      skinType: fields.skinType || undefined,
      skinConcerns: fields.skinConcerns || undefined,
      allergies: fields.allergies || undefined,
      currentProducts: fields.currentProducts || undefined,
      medicalConditions: fields.medicalConditions || undefined,
      intakeNotes: fields.intakeNotes || undefined,
    })
    setEditing(false)
  }

  async function handleDelete() {
    await remove({ id: clientId })
    navigate('/dashboard/clients')
  }

  if (editing) {
    return (
      <div className="p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Edit client</p>
        <h1 className="mb-8 font-display text-3xl tracking-tightest">{client.name}</h1>
        <form onSubmit={handleSave} className="max-w-3xl">
          <div className="grid grid-cols-2 gap-4">
            {FIELD_GROUPS.map((field) => (
              <label key={field.key} className={`flex flex-col gap-1 ${field.full ? 'col-span-2' : ''}`}>
                <span className="text-xs uppercase tracking-[0.15em] text-ink/50">{field.label}</span>
                {field.full ? (
                  <textarea
                    rows={3}
                    value={fields[field.key] ?? ''}
                    onChange={(e) => setFields((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                  />
                ) : (
                  <input
                    type={field.type ?? 'text'}
                    required={field.key === 'name'}
                    value={fields[field.key] ?? ''}
                    onChange={(e) => setFields((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => setEditing(false)} className="px-4 py-2.5 text-sm text-ink/50 hover:text-ink">
              Cancel
            </button>
            <button type="submit" className="bg-brand-500 px-6 py-2.5 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600">
              Save
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <Link to="/dashboard/clients" className="text-xs uppercase tracking-[0.2em] text-brand-500">
            ← Clients
          </Link>
          <h1 className="mt-1 font-display text-4xl tracking-tightest">{client.name}</h1>
          <p className="mt-1 text-sm text-ink/50">{[client.email, client.phone].filter(Boolean).join(' · ') || '—'}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={startEditing} className="border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5">
            Edit
          </button>
          <button onClick={handleDelete} className="text-sm text-brand-500 hover:text-brand-600">
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <NotesEditor clientId={clientId} initialContent={client.notesContent} />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.15em] text-ink/40">Intake details</p>
            <dl className="flex flex-col gap-2 text-sm">
              {client.skinType && <Detail label="Skin type" value={client.skinType} />}
              {client.skinConcerns && <Detail label="Skin concerns" value={client.skinConcerns} />}
              {client.allergies && <Detail label="Allergies" value={client.allergies} />}
              {client.currentProducts && <Detail label="Current products" value={client.currentProducts} />}
              {client.medicalConditions && <Detail label="Medical conditions" value={client.medicalConditions} />}
              {client.referralSource && <Detail label="Referral source" value={client.referralSource} />}
            </dl>
          </div>

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.15em] text-ink/40">Appointment history</p>
            <div className="flex flex-col gap-2">
              {appointments.length === 0 && <p className="text-sm text-ink/30">No appointments yet.</p>}
              {appointments.map((a) => (
                <div key={a._id} className="border border-ink/10 bg-white px-4 py-3 text-sm">
                  <p className="font-medium">{a.title}</p>
                  <p className="text-xs text-ink/40">{format(new Date(a.startTime), 'MMM d, yyyy · h:mm a')}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-brand-500">{a.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.1em] text-ink/30">{label}</dt>
      <dd className="text-ink/80">{value}</dd>
    </div>
  )
}

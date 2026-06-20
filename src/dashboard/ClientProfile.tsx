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
      <div className="px-10 py-8">
        <p className="ui-eyebrow">Edit client</p>
        <h1 className="mt-1.5 mb-8 font-display text-3xl tracking-tightest">{client.name}</h1>
        <form onSubmit={handleSave} className="ui-card max-w-3xl p-8">
          <div className="grid grid-cols-2 gap-5">
            {FIELD_GROUPS.map((field) => (
              <label key={field.key} className={`flex flex-col gap-1.5 ${field.full ? 'col-span-2' : ''}`}>
                <span className="ui-label">{field.label}</span>
                {field.full ? (
                  <textarea
                    rows={3}
                    value={fields[field.key] ?? ''}
                    onChange={(e) => setFields((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="ui-field resize-none"
                  />
                ) : (
                  <input
                    type={field.type ?? 'text'}
                    required={field.key === 'name'}
                    value={fields[field.key] ?? ''}
                    onChange={(e) => setFields((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="ui-field"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-8 flex justify-end gap-2 border-t border-ink/10 pt-6">
            <button type="button" onClick={() => setEditing(false)} className="ui-btn-ghost">
              Cancel
            </button>
            <button type="submit" className="ui-btn-primary">
              Save changes
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="px-10 py-8">
      <Link to="/dashboard/clients" className="text-sm text-ink/45 transition-colors hover:text-ink">
        ← Clients
      </Link>
      <div className="mt-4 mb-8 flex items-start justify-between border-b border-ink/15 pb-8">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full border border-ink/15 bg-paper-soft font-display text-xl text-ink/70">
            {client.name.trim().charAt(0).toUpperCase() || '?'}
          </span>
          <div>
            <h1 className="font-display text-4xl tracking-tightest">{client.name}</h1>
            <p className="mt-1 text-sm text-ink/50">
              {[client.email, client.phone].filter(Boolean).join(' · ') || '—'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={startEditing} className="ui-btn-secondary">
            Edit
          </button>
          <button onClick={handleDelete} className="ui-btn-ghost text-ink/45 hover:text-brand-500">
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <NotesEditor clientId={clientId} initialContent={client.notesContent} />
        </div>

        <div className="flex flex-col gap-8">
          <div className="ui-card p-5">
            <p className="ui-eyebrow mb-4">Intake details</p>
            <dl className="flex flex-col gap-3.5 text-sm">
              {client.skinType && <Detail label="Skin type" value={client.skinType} />}
              {client.skinConcerns && <Detail label="Skin concerns" value={client.skinConcerns} />}
              {client.allergies && <Detail label="Allergies" value={client.allergies} />}
              {client.currentProducts && <Detail label="Current products" value={client.currentProducts} />}
              {client.medicalConditions && <Detail label="Medical conditions" value={client.medicalConditions} />}
              {client.referralSource && <Detail label="Referral source" value={client.referralSource} />}
              {!client.skinType &&
                !client.skinConcerns &&
                !client.allergies &&
                !client.currentProducts &&
                !client.medicalConditions &&
                !client.referralSource && <p className="text-sm text-ink/30">No intake details yet.</p>}
            </dl>
          </div>

          <div>
            <p className="ui-eyebrow mb-3">Appointment history</p>
            <div className="flex flex-col gap-2">
              {appointments.length === 0 && <p className="text-sm text-ink/30">No appointments yet.</p>}
              {appointments.map((a) => (
                <div key={a._id} className="ui-card px-4 py-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{a.title}</p>
                    <StatusPill status={a.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-ink/40">{format(new Date(a.startTime), 'MMM d, yyyy · h:mm a')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: string }) {
  const styles =
    status === 'cancelled'
      ? 'border-ink/15 text-ink/45'
      : status === 'completed'
        ? 'border-ink/15 text-ink/55'
        : 'border-brand-500/30 bg-brand-100/40 text-brand-700'
  return (
    <span
      className={`flex-none rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] ${styles}`}
    >
      {status}
    </span>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.1em] text-ink/35">{label}</dt>
      <dd className="mt-0.5 text-ink/80">{value}</dd>
    </div>
  )
}

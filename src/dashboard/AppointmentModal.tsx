import { useState } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'

type Props = {
  appointmentId?: Id<'appointments'>
  initialRange?: { start: number; end: number }
  onClose: () => void
}

function toLocalInputValue(ms: number) {
  const d = new Date(ms)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function fromLocalInputValue(value: string) {
  return new Date(value).getTime()
}

export function AppointmentModal({ appointmentId, initialRange, onClose }: Props) {
  const existing = useQuery(api.appointments.get, appointmentId ? { id: appointmentId } : 'skip')
  if (appointmentId && existing === undefined) return null

  return (
    <AppointmentForm
      key={appointmentId ?? 'new'}
      appointmentId={appointmentId}
      existing={existing ?? null}
      initialRange={initialRange}
      onClose={onClose}
    />
  )
}

function AppointmentForm({
  appointmentId,
  existing,
  initialRange,
  onClose,
}: Props & { existing: ReturnType<typeof useQuery<typeof api.appointments.get>> | null }) {
  const clients = useQuery(api.clients.list)
  const create = useMutation(api.appointments.create)
  const update = useMutation(api.appointments.update)
  const remove = useMutation(api.appointments.remove)

  const [clientId, setClientId] = useState<Id<'clients'> | ''>(existing?.clientId ?? '')
  const [title, setTitle] = useState(existing?.title ?? '')
  const [start, setStart] = useState(existing?.startTime ?? initialRange?.start ?? 0)
  const [end, setEnd] = useState(existing?.endTime ?? initialRange?.end ?? 0)
  const [status, setStatus] = useState<'confirmed' | 'cancelled' | 'completed'>(existing?.status ?? 'confirmed')
  const [notes, setNotes] = useState(existing?.notes ?? '')
  const [saving, setSaving] = useState(false)
  const isEdit = Boolean(appointmentId)

  async function handleSave() {
    if (!clientId) return
    setSaving(true)
    try {
      if (isEdit && appointmentId) {
        await update({ id: appointmentId, title, startTime: start, endTime: end, status, notes })
      } else {
        await create({ clientId, title, startTime: start, endTime: end, notes })
      }
      onClose()
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!appointmentId) return
    await remove({ id: appointmentId })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4" onClick={onClose}>
      <div
        className="w-full max-w-md bg-paper p-8 text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="mb-1 text-xs uppercase tracking-[0.2em] text-brand-500">
          {isEdit ? 'Appointment' : 'New appointment'}
        </p>
        <h2 className="mb-6 font-display text-3xl tracking-tightest">
          {isEdit ? existing?.client?.name ?? 'Client' : 'Schedule'}
        </h2>

        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Client</span>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value as Id<'clients'>)}
              className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
            >
              <option value="" disabled>
                Select a client
              </option>
              {clients?.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Signature Facial"
              className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
            />
          </label>

          <div className="flex gap-3">
            <label className="flex flex-1 flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Start</span>
              <input
                type="datetime-local"
                value={toLocalInputValue(start)}
                onChange={(e) => setStart(fromLocalInputValue(e.target.value))}
                className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              />
            </label>
            <label className="flex flex-1 flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.15em] text-ink/50">End</span>
              <input
                type="datetime-local"
                value={toLocalInputValue(end)}
                onChange={(e) => setEnd(fromLocalInputValue(e.target.value))}
                className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              />
            </label>
          </div>

          {isEdit && (
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}
                className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              >
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </label>
          )}

          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
            />
          </label>
        </div>

        <div className="mt-8 flex items-center justify-between">
          {isEdit ? (
            <button onClick={handleDelete} className="text-sm text-brand-500 hover:text-brand-600">
              Delete
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm text-ink/50 hover:text-ink">
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving || !clientId || !title}
              className="bg-brand-500 px-5 py-2 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600 disabled:opacity-40"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

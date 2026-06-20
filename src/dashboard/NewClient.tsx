import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from 'convex/react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../convex/_generated/api'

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

export function NewClient() {
  const create = useMutation(api.clients.create)
  const navigate = useNavigate()
  const [fields, setFields] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  function setField(key: string, value: string) {
    setFields((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!fields.name?.trim()) return
    setSaving(true)
    try {
      const id = await create({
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
      navigate(`/dashboard/clients/${id}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-brand-500">New client</p>
      <h1 className="mb-8 font-display text-3xl tracking-tightest">Intake form</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl">
        <div className="grid grid-cols-2 gap-4">
          {FIELD_GROUPS.map((field) => (
            <label key={field.key} className={`flex flex-col gap-1 ${field.full ? 'col-span-2' : ''}`}>
              <span className="text-xs uppercase tracking-[0.15em] text-ink/50">{field.label}</span>
              {field.full ? (
                <textarea
                  rows={3}
                  value={fields[field.key] ?? ''}
                  onChange={(e) => setField(field.key, e.target.value)}
                  className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                />
              ) : (
                <input
                  type={field.type ?? 'text'}
                  required={field.key === 'name'}
                  value={fields[field.key] ?? ''}
                  onChange={(e) => setField(field.key, e.target.value)}
                  className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard/clients')}
            className="px-4 py-2.5 text-sm text-ink/50 hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="bg-brand-500 px-6 py-2.5 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600 disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  )
}

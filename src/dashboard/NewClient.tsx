import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from 'convex/react'
import { Link, useNavigate } from 'react-router-dom'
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
    <div className="px-10 py-8">
      <Link to="/dashboard/clients" className="text-sm text-ink/45 transition-colors hover:text-ink">
        ← Clients
      </Link>
      <p className="mt-4 ui-eyebrow">New client</p>
      <h1 className="mt-1.5 mb-8 font-display text-3xl tracking-tightest">Intake form</h1>

      <form onSubmit={handleSubmit} className="ui-card max-w-3xl p-8">
        <div className="grid grid-cols-2 gap-5">
          {FIELD_GROUPS.map((field) => (
            <label key={field.key} className={`flex flex-col gap-1.5 ${field.full ? 'col-span-2' : ''}`}>
              <span className="ui-label">{field.label}</span>
              {field.full ? (
                <textarea
                  rows={3}
                  value={fields[field.key] ?? ''}
                  onChange={(e) => setField(field.key, e.target.value)}
                  className="ui-field resize-none"
                />
              ) : (
                <input
                  type={field.type ?? 'text'}
                  required={field.key === 'name'}
                  value={fields[field.key] ?? ''}
                  onChange={(e) => setField(field.key, e.target.value)}
                  className="ui-field"
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-8 flex justify-end gap-2 border-t border-ink/10 pt-6">
          <button
            type="button"
            onClick={() => navigate('/dashboard/clients')}
            className="ui-btn-ghost"
          >
            Cancel
          </button>
          <button type="submit" disabled={saving} className="ui-btn-primary">
            Save client
          </button>
        </div>
      </form>
    </div>
  )
}

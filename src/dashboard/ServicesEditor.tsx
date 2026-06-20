import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'

export function ServicesEditor() {
  const services = useQuery(api.services.list)
  const create = useMutation(api.services.create)
  const update = useMutation(api.services.update)
  const remove = useMutation(api.services.remove)

  const [name, setName] = useState('')
  const [duration, setDuration] = useState('')
  const [price, setPrice] = useState('')

  async function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    await create({ name: name.trim(), duration: duration.trim(), price: price.trim() })
    setName('')
    setDuration('')
    setPrice('')
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6 border border-ink/10 bg-white">
        {services?.map((s) => (
          <div key={s._id} className="flex items-center gap-3 border-b border-ink/5 px-4 py-3 last:border-b-0">
            <input
              defaultValue={s.name}
              onBlur={(e) => e.target.value !== s.name && update({ id: s._id, name: e.target.value })}
              className="flex-1 border-none bg-transparent text-sm outline-none focus:underline"
            />
            <input
              defaultValue={s.duration}
              onBlur={(e) => e.target.value !== s.duration && update({ id: s._id, duration: e.target.value })}
              className="w-24 border-none bg-transparent text-sm text-ink/60 outline-none focus:underline"
            />
            <input
              defaultValue={s.price}
              onBlur={(e) => e.target.value !== s.price && update({ id: s._id, price: e.target.value })}
              className="w-20 border-none bg-transparent text-sm text-brand-500 outline-none focus:underline"
            />
            <button onClick={() => remove({ id: s._id as Id<'services'> })} className="text-xs text-ink/30 hover:text-brand-500">
              Remove
            </button>
          </div>
        ))}
        {services?.length === 0 && <p className="px-4 py-6 text-sm text-ink/40">No services yet — add one below.</p>}
      </div>

      <form onSubmit={handleAdd} className="flex items-end gap-3">
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Signature Facial"
            className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </label>
        <label className="flex w-28 flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Duration</span>
          <input
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="75 min"
            className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </label>
        <label className="flex w-24 flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Price</span>
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="$165"
            className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </label>
        <button
          type="submit"
          className="bg-brand-500 px-5 py-2.5 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600"
        >
          Add
        </button>
      </form>
    </div>
  )
}

import { useState } from 'react'
import { useQuery } from 'convex/react'
import { addDays, addWeeks, format, startOfWeek } from 'date-fns'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'
import { AppointmentModal } from './AppointmentModal'
import { END_HOUR, HOUR_HEIGHT, START_HOUR, formatHour, minutesToHeight, timeToOffset } from './calendar'

const HOURS = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i)

export function AppointmentsView() {
  const [weekOffset, setWeekOffset] = useState(0)
  const [modal, setModal] = useState<
    | { type: 'edit'; id: Id<'appointments'> }
    | { type: 'create'; start: number; end: number }
    | null
  >(null)

  const weekStart = addWeeks(startOfWeek(new Date(), { weekStartsOn: 1 }), weekOffset)
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const rangeStart = weekStart.getTime()
  const rangeEnd = addDays(weekStart, 7).getTime()

  const appointments = useQuery(api.appointments.listInRange, { start: rangeStart, end: rangeEnd })

  function appointmentsForDay(day: Date) {
    if (!appointments) return []
    return appointments.filter((a) => format(new Date(a.startTime), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'))
  }

  function handleSlotClick(day: Date, hour: number) {
    const start = new Date(day)
    start.setHours(hour, 0, 0, 0)
    const end = new Date(start.getTime() + 60 * 60000)
    setModal({ type: 'create', start: start.getTime(), end: end.getTime() })
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Appointments</p>
          <h1 className="font-display text-3xl tracking-tightest">{format(weekStart, 'MMMM yyyy')}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWeekOffset((w) => w - 1)}
            className="border border-ink/15 px-3 py-1.5 text-sm hover:bg-ink/5"
          >
            ←
          </button>
          <button
            onClick={() => setWeekOffset(0)}
            className="border border-ink/15 px-3 py-1.5 text-sm hover:bg-ink/5"
          >
            Today
          </button>
          <button
            onClick={() => setWeekOffset((w) => w + 1)}
            className="border border-ink/15 px-3 py-1.5 text-sm hover:bg-ink/5"
          >
            →
          </button>
        </div>
      </div>

      <div className="flex border border-ink/10 bg-white">
        <div className="w-16 flex-none border-r border-ink/10">
          <div className="h-12 border-b border-ink/10" />
          {HOURS.map((hour) => (
            <div
              key={hour}
              style={{ height: HOUR_HEIGHT }}
              className="border-b border-ink/5 px-2 pt-1 text-right text-[11px] text-ink/40"
            >
              {formatHour(hour)}
            </div>
          ))}
        </div>

        {days.map((day) => {
          const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
          return (
            <div key={day.toISOString()} className="flex-1 border-r border-ink/10 last:border-r-0">
              <div
                className={`flex h-12 flex-col items-center justify-center border-b border-ink/10 ${
                  isToday ? 'bg-brand-500/5' : ''
                }`}
              >
                <span className="text-[11px] uppercase tracking-[0.15em] text-ink/40">{format(day, 'EEE')}</span>
                <span className={`font-display text-sm ${isToday ? 'text-brand-500' : ''}`}>{format(day, 'd')}</span>
              </div>
              <div
                className="relative"
                style={{ height: (END_HOUR - START_HOUR) * HOUR_HEIGHT }}
              >
                {HOURS.map((hour) => (
                  <div
                    key={hour}
                    onClick={() => handleSlotClick(day, hour)}
                    style={{ height: HOUR_HEIGHT }}
                    className="cursor-pointer border-b border-ink/5 transition-colors hover:bg-brand-500/5"
                  />
                ))}

                {appointmentsForDay(day).map((a) => (
                  <button
                    key={a._id}
                    onClick={(e) => {
                      e.stopPropagation()
                      setModal({ type: 'edit', id: a._id })
                    }}
                    style={{
                      top: Math.max(timeToOffset(a.startTime), 0),
                      height: minutesToHeight(a.startTime, a.endTime),
                    }}
                    className={`absolute left-1 right-1 overflow-hidden rounded border-l-2 px-2 py-1 text-left text-xs shadow-sm transition-opacity hover:opacity-90 ${
                      a.status === 'cancelled'
                        ? 'border-ink/30 bg-ink/5 text-ink/40 line-through'
                        : a.status === 'completed'
                          ? 'border-ink/30 bg-ink/5 text-ink/60'
                          : 'border-brand-500 bg-brand-100 text-brand-700'
                    }`}
                  >
                    <p className="truncate font-medium">{a.title}</p>
                    <p className="truncate text-[11px] opacity-70">{format(new Date(a.startTime), 'h:mm a')}</p>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {modal?.type === 'create' && (
        <AppointmentModal
          initialRange={{ start: modal.start, end: modal.end }}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'edit' && (
        <AppointmentModal appointmentId={modal.id} onClose={() => setModal(null)} />
      )}
    </div>
  )
}

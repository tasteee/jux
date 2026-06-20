import { useState } from "react";
import { useQuery } from "convex/react";
import { addDays, addWeeks, format, startOfWeek } from "date-fns";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { AppointmentModal } from "./AppointmentModal";
import "./appointments-view.css";

import {
  END_HOUR,
  HOUR_HEIGHT,
  START_HOUR,
  formatHour,
  minutesToHeight,
  timeToOffset,
} from "./calendar";

const HOURS = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, i) => START_HOUR + i,
);

export function AppointmentsView() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [modal, setModal] = useState<
    | { type: "edit"; id: Id<"appointments"> }
    | { type: "create"; start: number; end: number }
    | null
  >(null);

  const weekStart = addWeeks(
    startOfWeek(new Date(), { weekStartsOn: 1 }),
    weekOffset,
  );
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const weekEnd = addDays(weekStart, 6);
  const rangeStart = weekStart.getTime();
  const rangeEnd = addDays(weekStart, 7).getTime();

  const appointments = useQuery(api.appointments.listInRange, {
    start: rangeStart,
    end: rangeEnd,
  });

  function appointmentsForDay(day: Date) {
    if (!appointments) return [];
    return appointments.filter(
      (a) =>
        format(new Date(a.startTime), "yyyy-MM-dd") ===
        format(day, "yyyy-MM-dd"),
    );
  }

  function handleSlotClick(day: Date, hour: number) {
    const start = new Date(day);
    start.setHours(hour, 0, 0, 0);
    const end = new Date(start.getTime() + 60 * 60000);
    setModal({ type: "create", start: start.getTime(), end: end.getTime() });
  }

  const rangeLabel =
    weekStart.getMonth() === weekEnd.getMonth()
      ? `${format(weekStart, "MMM d")} – ${format(weekEnd, "d, yyyy")}`
      : `${format(weekStart, "MMM d")} – ${format(weekEnd, "MMM d, yyyy")}`;

  return (
    <div className="px-10 py-8">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="ui-eyebrow">Appointments</p>
          <h1 className="mt-1.5 font-display text-3xl tracking-tightest">
            {format(weekStart, "MMMM yyyy")}
          </h1>
          <p className="mt-1 text-sm text-ink/45">{rangeLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWeekOffset((w) => w - 1)}
            className="ui-icon-btn"
            aria-label="Previous week"
          >
            ←
          </button>
          <button
            onClick={() => setWeekOffset(0)}
            className="ui-btn-secondary px-4 py-2"
          >
            Today
          </button>
          <button
            onClick={() => setWeekOffset((w) => w + 1)}
            className="ui-icon-btn"
            aria-label="Next week"
          >
            →
          </button>
        </div>
      </div>

      <div className="ui-card overflow-hidden">
        <div className="flex">
          <div className="w-16 flex-none border-r border-ink/15">
            <div className="h-14 border-b border-ink/15" />
            {HOURS.map((hour) => (
              <div
                key={hour}
                style={{ height: HOUR_HEIGHT }}
                className="hourBlock relative flex justify-center pt-2"
              >
                <span className="text-[11px] font-medium text-ink/45">
                  {formatHour(hour)}
                </span>
              </div>
            ))}
          </div>

          {days.map((day) => {
            const isToday =
              format(day, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
            return (
              <div
                key={day.toISOString()}
                className="flex-1 border-r border-ink/15 last:border-r-0"
              >
                <div className="flex h-14 flex-col items-center justify-center gap-0.5 border-b border-ink/15">
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink/45">
                    {format(day, "EEE")}
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full font-display text-sm ${
                      isToday ? "bg-brand-500 text-paper" : "text-ink/70"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                </div>
                <div
                  className="relative"
                  style={{ height: (END_HOUR - START_HOUR) * HOUR_HEIGHT }}
                >
                  {HOURS.map((hour, i) => (
                    <div
                      key={hour}
                      onClick={() => handleSlotClick(day, hour)}
                      style={{ height: HOUR_HEIGHT }}
                      className={`cursor-pointer transition-colors hover:bg-brand-500/[0.06] ${
                        i === 0 ? "" : "border-t border-ink/8"
                      }`}
                    />
                  ))}

                  {appointmentsForDay(day).map((a) => (
                    <button
                      key={a._id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setModal({ type: "edit", id: a._id });
                      }}
                      style={{
                        top: Math.max(timeToOffset(a.startTime), 0),
                        height: minutesToHeight(a.startTime, a.endTime),
                      }}
                      className={`absolute left-1 right-1 overflow-hidden rounded-md border-l-2 px-2 py-1 text-left text-xs transition-colors ${
                        a.status === "cancelled"
                          ? "border-ink/25 bg-ink/[0.04] text-ink/40 line-through"
                          : a.status === "completed"
                            ? "border-ink/30 bg-ink/[0.04] text-ink/60"
                            : "border-brand-500 bg-brand-100/60 text-brand-700 hover:bg-brand-100"
                      }`}
                    >
                      <p className="truncate font-medium">{a.title}</p>
                      <p className="truncate text-[11px] opacity-70">
                        {format(new Date(a.startTime), "h:mm a")}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {modal?.type === "create" && (
        <AppointmentModal
          initialRange={{ start: modal.start, end: modal.end }}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === "edit" && (
        <AppointmentModal
          appointmentId={modal.id}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

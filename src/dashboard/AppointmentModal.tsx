import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

type Props = {
  appointmentId?: Id<"appointments">;
  initialRange?: { start: number; end: number };
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

function toDateInput(ms: number) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function toTimeInput(ms: number) {
  const d = new Date(ms);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function combine(dateStr: string, timeStr: string) {
  return new Date(`${dateStr}T${timeStr}`).getTime();
}

export function AppointmentModal({
  appointmentId,
  initialRange,
  onClose,
}: Props) {
  const existing = useQuery(
    api.appointments.get,
    appointmentId ? { id: appointmentId } : "skip",
  );
  if (appointmentId && existing === undefined) return null;

  return (
    <AppointmentForm
      key={appointmentId ?? "new"}
      appointmentId={appointmentId}
      existing={existing ?? null}
      initialRange={initialRange}
      onClose={onClose}
    />
  );
}

function AppointmentForm({
  appointmentId,
  existing,
  initialRange,
  onClose,
}: Props & {
  existing: ReturnType<typeof useQuery<typeof api.appointments.get>> | null;
}) {
  const clients = useQuery(api.clients.list);
  const create = useMutation(api.appointments.create);
  const update = useMutation(api.appointments.update);
  const remove = useMutation(api.appointments.remove);

  const [clientId, setClientId] = useState<Id<"clients"> | "">(
    existing?.clientId ?? "",
  );
  const [title, setTitle] = useState(existing?.title ?? "");

  const initialStart = existing?.startTime ?? initialRange?.start ?? Date.now();
  const initialEnd =
    existing?.endTime ?? initialRange?.end ?? initialStart + 60 * 60000;
  const [date, setDate] = useState(toDateInput(initialStart));
  const [time, setTime] = useState(toTimeInput(initialStart));
  const [duration, setDuration] = useState(
    Math.max(15, Math.round((initialEnd - initialStart) / 60000)),
  );
  const [status, setStatus] = useState<"confirmed" | "cancelled" | "completed">(
    existing?.status ?? "confirmed",
  );
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(appointmentId);

  async function handleSave() {
    if (!clientId) return;
    const startTime = combine(date, time);
    const endTime = startTime + duration * 60000;
    setSaving(true);
    try {
      if (isEdit && appointmentId) {
        await update({
          id: appointmentId,
          title,
          startTime,
          endTime,
          status,
          notes,
        });
      } else {
        await create({
          clientId,
          title,
          startTime,
          endTime,
          notes,
        });
      }
      onClose();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!appointmentId) return;
    await remove({ id: appointmentId });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="ui-card w-full max-w-xl p-8 text-ink"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="ui-eyebrow">
          {isEdit ? "Appointment" : "New appointment"}
        </p>
        <h2 className="mt-2 mb-6 font-display text-3xl tracking-tightest">
          {isEdit ? (existing?.client?.name ?? "Client") : "Schedule"}
        </h2>

        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="ui-label">Client</span>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value as Id<"clients">)}
              className="ui-field"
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

          <label className="flex flex-col gap-1.5">
            <span className="ui-label">Title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Signature Facial"
              className="ui-field"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="ui-label">Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="ui-field"
            />
          </label>

          <div className="flex gap-3">
            <label className="flex flex-1 flex-col gap-1.5">
              <span className="ui-label">Start time</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="ui-field"
              />
            </label>
            <label className="flex flex-1 flex-col gap-1.5">
              <span className="ui-label">Duration (min)</span>
              <input
                type="number"
                min={15}
                step={15}
                value={duration}
                onChange={(e) =>
                  setDuration(Math.max(0, Number(e.target.value)))
                }
                className="ui-field"
              />
            </label>
          </div>

          {isEdit && (
            <label className="flex flex-col gap-1.5">
              <span className="ui-label">Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}
                className="ui-field"
              >
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </label>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="ui-label">Notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="ui-field resize-none"
            />
          </label>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-6">
          {isEdit ? (
            <button
              onClick={handleDelete}
              className="text-sm font-medium text-brand-500 transition-colors hover:text-brand-600"
            >
              Delete
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button onClick={onClose} className="ui-btn-ghost">
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving || !clientId || !title}
              className="ui-btn-primary"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

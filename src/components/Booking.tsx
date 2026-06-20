import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Marquee } from "./Marquee";
import { useSiteText } from "../content/useSiteText";

export function Booking() {
  const marquee = useSiteText("booking.marquee");
  const heading1 = useSiteText("booking.heading1");
  const heading2 = useSiteText("booking.heading2");
  const paragraph = useSiteText("booking.paragraph");
  const cta = useSiteText("booking.cta");
  const email = useSiteText("booking.email");
  const studioValue = useSiteText("booking.studioValue");
  const hoursValue = useSiteText("booking.hoursValue");

  const [open, setOpen] = useState(false);

  return (
    <section id="booking" className="grain relative bg-ink-soft text-paper">
      <Marquee text={marquee} />

      <div className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <div className="flex flex-col items-start gap-10">
          <div>
            <h2 className="font-display text-[12vw] leading-[1.05] tracking-tightest md:text-7xl">
              {heading1}
              <br />
              <span className="glow-text italic text-brand-400">
                {heading2}
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-paper/80">{paragraph}</p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center whitespace-nowrap rounded-full bg-brand-500 px-9 py-5 text-base font-medium tracking-wide text-paper transition-colors hover:bg-brand-400"
            >
              {cta} &rarr;
            </button>
          </div>
        </div>

        <div className="mt-20 grid gap-8 border-t border-paper/10 pt-10 text-base text-paper/80 sm:grid-cols-3">
          <div>
            <p className="mb-1 text-sm uppercase tracking-[0.2em] text-paper/55">
              Studio
            </p>
            <p>{studioValue}</p>
          </div>
          <div>
            <p className="mb-1 text-sm uppercase tracking-[0.2em] text-paper/55">
              Contact
            </p>
            <p>{email}</p>
          </div>
          <div>
            <p className="mb-1 text-sm uppercase tracking-[0.2em] text-paper/55">
              Hours
            </p>
            <p>{hoursValue}</p>
          </div>
        </div>
      </div>

      <BookingModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function BookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const submit = useMutation(api.bookings.submit);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  // Close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Reset the form whenever the modal is reopened.
  useEffect(() => {
    if (open) {
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setStatus("idle");
    }
  }, [open]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setStatus("sending");
    try {
      await submit({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        message: message.trim() || undefined,
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Booking enquiry"
            className="relative w-full max-w-lg rounded-3xl bg-paper p-8 text-ink shadow-2xl md:p-10"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 text-2xl leading-none text-ink/40 transition-colors hover:text-ink"
            >
              &times;
            </button>

            {status === "sent" ? (
              <div className="py-6 text-center">
                <h3 className="font-display text-3xl tracking-tightest">
                  Thank you
                </h3>
                <p className="mt-4 text-ink/70">
                  Your enquiry has been sent. We&rsquo;ll be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-8 inline-flex items-center rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-3xl tracking-tightest">
                  Request a booking
                </h3>
                <p className="mt-2 text-sm text-ink/60">
                  Leave your details and we&rsquo;ll reach out to confirm.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
                  <Field label="Name" required>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Phone" required>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Email" optional>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Message" optional>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`${inputClass} resize-none`}
                    />
                  </Field>

                  {status === "error" && (
                    <p className="text-sm text-red-600">
                      Something went wrong. Please try again or email us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-500 px-9 py-4 text-base font-medium tracking-wide text-paper transition-colors hover:bg-brand-400 disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send enquiry"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-paper-soft/40 px-4 py-3 text-ink outline-none transition-colors focus:border-ink/40";

function Field({
  label,
  required,
  optional,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs uppercase tracking-[0.2em] text-ink/50">
        {label}
        {required && <span className="text-brand-500"> *</span>}
        {optional && <span className="text-ink/35"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

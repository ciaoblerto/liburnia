"use client";

import { FormEvent, useMemo, useState } from "react";

type ReservationState = "idle" | "submitting" | "success" | "error";

const defaultDateTime = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(19, 0, 0, 0);
  return date.toISOString().slice(0, 16);
};

export function ReservationForm() {
  const [status, setStatus] = useState<ReservationState>("idle");
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: 2,
    reservationAt: defaultDateTime(),
    notes: "",
  });

  const buttonText = useMemo(() => {
    if (status === "submitting") return "Reserving...";
    return "Book table";
  }, [status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          reservationAt: new Date(formData.reservationAt).toISOString(),
        }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Reservation failed.");
      }

      setStatus("success");
      setMessage(data.message ?? "Reservation confirmed.");
      setFormData((prev) => ({
        ...prev,
        notes: "",
      }));
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Reservation failed.");
    }
  };

  return (
    <section id="booking" className="section shell">
      <p className="eyebrow">Reservations</p>
      <h2 className="section-title">Reserve your table online</h2>
      <p className="section-lede muted">
        Tell us when you would like to dine; we will confirm by email. For larger parties or same
        day requests, call the house.
      </p>

      <div className="booking-layout">
        <form className="booking-form" onSubmit={onSubmit}>
          <label>
            Full name
            <input
              required
              value={formData.name}
              onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            />
          </label>

          <label>
            Email
            <input
              required
              type="email"
              value={formData.email}
              onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
            />
          </label>

          <label>
            Phone
            <input
              required
              value={formData.phone}
              onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
            />
          </label>

          <label>
            Guests
            <input
              required
              type="number"
              min={1}
              max={12}
              value={formData.guests}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, guests: Number(event.target.value) }))
              }
            />
          </label>

          <label>
            Date and time
            <input
              required
              type="datetime-local"
              value={formData.reservationAt}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, reservationAt: event.target.value }))
              }
            />
          </label>

          <label>
            Special request
            <textarea
              rows={4}
              value={formData.notes}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, notes: event.target.value }))
              }
            />
          </label>

          <button type="submit" disabled={status === "submitting"}>
            {buttonText}
          </button>

          {message ? (
            <p className={status === "error" ? "error-text" : "success-text"}>{message}</p>
          ) : null}
        </form>

        <aside className="booking-aside" aria-label="Reservation notes">
          <p className="booking-aside-title">At the table</p>
          <p className="booking-aside-text muted">
            We hold reservations for fifteen minutes past the booked time. Dietary needs and
            celebrations are welcome in the notes—our kitchen will do its best to honour them.
          </p>
          <p className="booking-aside-meta">Parties over six · kindly call the restaurant</p>
        </aside>
      </div>
    </section>
  );
}

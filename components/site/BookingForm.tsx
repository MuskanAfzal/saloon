"use client";

import { useState } from "react";
import type { Service } from "@/lib/types";

export function BookingForm({ services }: { services: Service[] }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("/api/bookings", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData)),
      headers: { "Content-Type": "application/json" }
    });

    setLoading(false);

    if (res.ok) {
      form.reset();
      setMessage("Your appointment request has been submitted. Our team will confirm it soon.");
    } else {
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={submit} className="card grid gap-6 p-6 md:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="label">Full Name</label>
          <input name="customer_name" className="input" required />
        </div>
        <div>
          <label className="label">Phone Number</label>
          <input name="customer_phone" className="input" required />
        </div>
        <div>
          <label className="label">Email</label>
          <input name="customer_email" type="email" className="input" />
        </div>
        <div>
          <label className="label">Service</label>
          <select name="service_id" className="input" required>
            <option value="">Choose service</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>{service.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Preferred Date</label>
          <input name="appointment_date" type="date" className="input" required />
        </div>
        <div>
          <label className="label">Preferred Time</label>
          <input name="appointment_time" type="time" className="input" required />
        </div>
      </div>

      <div>
        <label className="label">Special Request</label>
        <textarea name="notes" className="input min-h-32" />
      </div>

      <button disabled={loading} className="btn-primary w-fit">
        {loading ? "Submitting..." : "Request Appointment"}
      </button>

      {message && <p className="rounded bg-cream p-4 text-sm text-neutral-700">{message}</p>}
    </form>
  );
}

"use client";

import { useState } from "react";

const SUBJECTS = [
  "Buy a property",
  "Rent a property",
  "Sell / list my property",
  "Agricultural land",
  "Plots & societies",
  "Commercial investment",
  "General enquiry",
];

export function ContactForm({ defaultSubject = "General enquiry" }: { defaultSubject?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(json.error || "Could not send message");
      setStatus("ok");
      setMessage("Shukriya. Our Faisalabad desk will reply within one business day.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-[0_16px_50px_rgba(7,20,40,0.08)]">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Full name"
          className="rounded-xl border border-navy/10 px-3 py-3 text-sm outline-none focus:border-gold"
        />
        <input
          name="phone"
          required
          placeholder="Phone"
          className="rounded-xl border border-navy/10 px-3 py-3 text-sm outline-none focus:border-gold"
        />
      </div>
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className="rounded-xl border border-navy/10 px-3 py-3 text-sm outline-none focus:border-gold"
      />
      <select
        name="subject"
        defaultValue={defaultSubject}
        className="rounded-xl border border-navy/10 px-3 py-3 text-sm outline-none focus:border-gold"
      >
        {SUBJECTS.map((subject) => (
          <option key={subject}>{subject}</option>
        ))}
      </select>
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Tell us what you are looking for — area, budget, size."
        className="rounded-xl border border-navy/10 px-3 py-3 text-sm outline-none focus:border-gold"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-navy py-3 text-sm font-semibold text-cream"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
      {message ? (
        <p className={`text-sm ${status === "error" ? "text-red-600" : "text-forest"}`}>{message}</p>
      ) : null}
    </form>
  );
}

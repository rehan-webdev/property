"use client";

import { useState } from "react";

export function InquiryForm({
  propertyId,
  propertyTitle,
}: {
  propertyId: number;
  propertyTitle: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, propertyId }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(json.error || "Could not send inquiry");
      setStatus("ok");
      setMessage("Received. An advisor will call you shortly.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <p className="font-display text-2xl text-navy">Enquire about this listing</p>
      <p className="text-sm text-ink/60">{propertyTitle}</p>
      <input
        name="name"
        required
        placeholder="Full name"
        className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
      <input
        name="phone"
        required
        placeholder="Mobile number"
        className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
      <textarea
        name="message"
        required
        rows={4}
        defaultValue={`I would like a viewing for ${propertyTitle}.`}
        className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-gold py-3 text-sm font-semibold text-navy"
      >
        {status === "loading" ? "Sending…" : "Request a viewing"}
      </button>
      {message ? (
        <p className={`text-sm ${status === "error" ? "text-red-600" : "text-forest"}`}>{message}</p>
      ) : null}
    </form>
  );
}

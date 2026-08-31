"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error || "Could not subscribe");
      setStatus("ok");
      setMessage("You are on the list. Shukriya.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-5">
      <p className="text-xs uppercase tracking-[0.16em] text-cream/60">Market notes</p>
      <div className="mt-2 flex overflow-hidden rounded-full border border-white/15">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="w-full bg-transparent px-4 py-2 text-sm text-cream outline-none placeholder:text-cream/40"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-gold px-4 text-xs font-semibold uppercase tracking-wide text-navy"
        >
          {status === "loading" ? "..." : "Join"}
        </button>
      </div>
      {message ? (
        <p className={`mt-2 text-xs ${status === "error" ? "text-red-300" : "text-gold-soft"}`}>{message}</p>
      ) : null}
    </form>
  );
}

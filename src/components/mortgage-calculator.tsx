"use client";

import { useMemo, useState } from "react";
import { formatPKR } from "@/lib/format";

export function MortgageCalculator({ price }: { price: number }) {
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(14);
  const [years, setYears] = useState(15);

  const result = useMemo(() => {
    const principal = price * (1 - down / 100);
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    if (principal <= 0 || monthlyRate <= 0) {
      return { emi: 0, principal, interest: 0 };
    }
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    return { emi, principal, interest: emi * n - principal };
  }, [price, down, rate, years]);

  return (
    <div className="rounded-3xl border border-navy/10 bg-cream/50 p-5">
      <p className="font-display text-2xl text-navy">Islamic / conventional estimate</p>
      <p className="mt-1 text-sm text-ink/60">
        Indicative monthly payment. Banks set final KIBOR-linked rates after credit approval.
      </p>
      <label className="mt-4 grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
        Down payment {down}%
        <input
          type="range"
          min={10}
          max={50}
          value={down}
          onChange={(e) => setDown(Number(e.target.value))}
        />
      </label>
      <label className="mt-3 grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
        Annual rate {rate}%
        <input type="range" min={8} max={22} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      </label>
      <label className="mt-3 grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
        Tenure {years} years
        <input type="range" min={5} max={25} value={years} onChange={(e) => setYears(Number(e.target.value))} />
      </label>
      <div className="mt-5 grid gap-2 rounded-2xl bg-navy p-4 text-cream">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">Estimated monthly</p>
        <p className="font-display text-3xl">{formatPKR(Math.round(result.emi))}</p>
        <p className="text-xs text-cream/70">
          Financed {formatPKR(Math.round(result.principal))} · Interest {formatPKR(Math.round(result.interest))}
        </p>
      </div>
    </div>
  );
}

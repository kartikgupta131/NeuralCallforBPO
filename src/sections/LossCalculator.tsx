// ============================================================
// "What does one fake call cost your business?" – loss + ROI.
// Every input is the user's own assumption. Price per check is
// NOT Neural Defend's pricing.
// ============================================================
import { useState } from "react";
import { motion } from "framer-motion";
import { usd } from "../lib/ops";
import { Magnetic } from "../components/ui";

const INPUTS = [
  { k: "amount", label: "Unauthorised transaction amount", min: 500, max: 100000, step: 500, fmt: (n: number) => usd(n) },
  { k: "liability", label: "Share of the loss your BPO bears (contract liability)", min: 0, max: 100, step: 5, fmt: (n: number) => `${n}%` },
  { k: "investigation", label: "Investigation & remediation cost per incident", min: 0, max: 10000, step: 100, fmt: (n: number) => usd(n) },
  { k: "penalty", label: "Client penalty or SLA credit per incident", min: 0, max: 25000, step: 250, fmt: (n: number) => usd(n) },
  { k: "frauds", label: "Successful synthetic-voice frauds per month (today)", min: 0, max: 50, step: 1, fmt: (n: number) => `${n}` },
  { k: "stopRate", label: "Share stopped once agents get a flag (assumption)", min: 0, max: 100, step: 5, fmt: (n: number) => `${n}%` },
  { k: "checks", label: "Sensitive calls checked per month", min: 1000, max: 500000, step: 1000, fmt: (n: number) => n.toLocaleString("en-US") },
  { k: "price", label: "Price per check (our assumption)", min: 0.01, max: 0.5, step: 0.01, fmt: (n: number) => `$${n.toFixed(2)}` },
] as const;
type K = (typeof INPUTS)[number]["k"];

export default function LossCalculator({ onBook }: { onBook: () => void }) {
  const [v, setV] = useState<Record<K, number>>({ amount: 9800, liability: 30, investigation: 1200, penalty: 2500, frauds: 4, stopRate: 70, checks: 50000, price: 0.05 });
  const perCall = v.amount * (v.liability / 100) + v.investigation + v.penalty;
  const monthly = perCall * v.frauds;
  const avoided = monthly * (v.stopRate / 100);
  const cost = v.checks * v.price;
  const net = avoided - cost;
  const roi = cost > 0 ? avoided / cost : 0;

  return (
    <section id="roi" className="section">
      <div className="container-x">
        <motion.h2 className="hero-heading text-center font-black uppercase leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.2rem, 6.5vw, 96px)" }}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7 }}>
          What does one fake call cost your business?
        </motion.h2>
        <p className="lede mx-auto mt-6 text-center">Move the sliders to your own numbers. Nothing here is a quote or a guaranteed result.</p>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <div className="glass rounded-[32px] p-5 sm:p-8">
            <div className="space-y-6">
              {INPUTS.map((inp) => (
                <label key={inp.k} className="block">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px]">{inp.label}</span>
                    <span className="shrink-0 text-lg font-semibold tabular-nums">{inp.fmt(v[inp.k])}</span>
                  </span>
                  <input type="range" min={inp.min} max={inp.max} step={inp.step} value={v[inp.k]} aria-label={inp.label}
                    onChange={(e) => setV({ ...v, [inp.k]: Number(e.target.value) })}
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan" />
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-[32px] bg-[linear-gradient(150deg,#1a0a2a,#4b0d7f_70%,#8814d6)] p-6 text-[#eee9fb] sm:p-8">
              <p className="text-xs uppercase tracking-widest opacity-70">Cost of one successful fake call to your BPO</p>
              <motion.p key={perCall} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} className="mt-2 font-black leading-none" style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}>{usd(perCall)}</motion.p>
              <p className="mt-3 text-sm opacity-75">{usd(v.amount)} × {v.liability}% liability + {usd(v.investigation)} investigation + {usd(v.penalty)} penalty</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Out label="Monthly exposure today" value={usd(monthly)} tone="text-danger" />
              <Out label="Potential loss avoided / month" value={usd(avoided)} tone="text-ok" />
              <Out label="NeuroCall checks / month" value={usd(cost)} />
              <Out label="Net potential saving / month" value={net < 0 ? `−${usd(-net)}` : usd(net)} tone={net < 0 ? "text-danger" : "text-ok"} />
            </div>
            <div className="glass rounded-3xl p-5">
              <p className="text-[15px]">
                That's about <b className="text-ok">{usd(Math.max(net, 0) * 12)}</b> a year
                {roi >= 1 ? <>, or <b className="text-cyan">${roi.toFixed(roi >= 10 ? 0 : 1)}</b> of potential loss avoided for every $1 spent on checks.</> : "."}
              </p>
              <p className="mt-2 text-xs text-fg-2">Assumptions are yours. NeuroCall only flags synthetic speech; the “stopped” share depends on your agents following your verification procedure.</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Magnetic onClick={onBook}>Book a 15-minute evaluation</Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Out({ label, value, tone = "" }: { label: string; value: string; tone?: string }) {
  return (
    <div className="glass rounded-3xl p-4 sm:p-5">
      <p className="text-[13px] leading-tight text-fg-2">{label}</p>
      <motion.p key={value} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className={`mt-1 text-[clamp(20px,2.4vw,28px)] font-bold tabular-nums ${tone}`}>{value}</motion.p>
    </div>
  );
}

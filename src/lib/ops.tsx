// ============================================================
// Shared demo state: the call simulator writes incidents here,
// and the simulator reads its session log from here.
// Everything is DETERMINISTIC SIMULATED DATA. No audio is analysed
// and no real NeuroCall API is connected.
// ============================================================
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Voice = "synthetic" | "none";
export type Action = "continue" | "escalate" | "automate" | "ended";

export type Incident = {
  id: string;
  time: string;
  category: string;
  voice: Voice;
  verification: string;
  exposure: number;      // USD at risk on this call
  avoided: number;       // USD of exposure stopped by the action taken
  action: string;
  latency: number;       // simulated detection latency, seconds
  mine?: boolean;        // created in this browser session by the simulator
};

// Baseline: a simulated shift on a 300-seat financial-services floor.
const BASE = { calls: 12480, flagged: 37, escalated: 29, latencySum: 12480 * 0.21, exposure: 286400, avoided: 241900 };

const SEED: Incident[] = [
  { id: "CL-20418", time: "14:52:07", category: "Wire transfer to new payee", voice: "synthetic", verification: "Callback: customer denied request", exposure: 18500, avoided: 18500, action: "Paused & escalated", latency: 0.19 },
  { id: "CL-20411", time: "14:49:33", category: "Card declined enquiry", voice: "none", verification: "Standard authentication passed", exposure: 0, avoided: 0, action: "Continued", latency: 0.22 },
  { id: "CL-20406", time: "14:46:58", category: "Claim status (authorised AI assistant)", voice: "synthetic", verification: "Consent on file, non-sensitive", exposure: 0, avoided: 0, action: "Routed to AI-assistant workflow", latency: 0.2 },
  { id: "CL-20397", time: "14:41:12", category: "Change phone number on file", voice: "synthetic", verification: "Callback: customer denied request", exposure: 9800, avoided: 9800, action: "Paused & escalated", latency: 0.18 },
  { id: "CL-20385", time: "14:37:45", category: "Password reset", voice: "none", verification: "Knowledge check failed → fraud team", exposure: 6200, avoided: 6200, action: "Standard fraud procedure", latency: 0.23 },
  { id: "CL-20379", time: "14:33:20", category: "Balance enquiry", voice: "none", verification: "Standard authentication passed", exposure: 0, avoided: 0, action: "Continued", latency: 0.21 },
];

type Ops = {
  incidents: Incident[];
  stats: { calls: number; flagged: number; clean: number; escalated: number; latency: number; exposure: number; avoided: number };
  add: (i: Omit<Incident, "id" | "time" | "mine">) => Incident;
  reset: () => void;
  mineCount: number;
};

const Ctx = createContext<Ops | null>(null);

export function OpsProvider({ children }: { children: ReactNode }) {
  const [mine, setMine] = useState<Incident[]>([]);
  const add = useCallback((i: Omit<Incident, "id" | "time" | "mine">) => {
    const now = new Date();
    const inc: Incident = {
      ...i,
      id: `CL-${String(20420 + Math.floor(Math.random() * 9000)).padStart(5, "0")}`,
      time: now.toLocaleTimeString("en-GB", { hour12: false }),
      mine: true,
    };
    setMine((m) => [inc, ...m]);
    return inc;
  }, []);
  const reset = useCallback(() => setMine([]), []);

  const stats = useMemo(() => {
    const flaggedMine = mine.filter((m) => m.voice === "synthetic").length;
    const escalatedMine = mine.filter((m) => m.action.startsWith("Paused")).length;
    const calls = BASE.calls + mine.length;
    return {
      calls,
      flagged: BASE.flagged + flaggedMine,
      clean: calls - (BASE.flagged + flaggedMine),
      escalated: BASE.escalated + escalatedMine,
      latency: (BASE.latencySum + mine.reduce((a, m) => a + m.latency, 0)) / calls,
      exposure: BASE.exposure + mine.reduce((a, m) => a + m.exposure, 0),
      avoided: BASE.avoided + mine.reduce((a, m) => a + m.avoided, 0),
    };
  }, [mine]);

  const value = useMemo(() => ({ incidents: [...mine, ...SEED], stats, add, reset, mineCount: mine.length }), [mine, stats, add, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOps() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useOps must be used inside OpsProvider");
  return v;
}

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

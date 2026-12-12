// Two rows of call cards that slide in opposite directions as you scroll
// (Vesper's image marquee, with contact-centre calls instead of pictures).
import { useEffect, useRef } from "react";

type Tile = { kind: "synthetic" | "assistant" | "none"; who: string; quote: string; note: string };
const TILES: Tile[] = [
  { kind: "synthetic", who: "“Account holder” · Card services", quote: "I lost my phone. Update my number, then send a wire today.", note: "Pause & verify · $9,800 at risk" },
  { kind: "none", who: "Cardholder · Chicago", quote: "Why was my card declined this morning?", note: "Standard authentication" },
  { kind: "assistant", who: "AI assistant · Insurance", quote: "I'm calling for Priya Shah to check her claim status.", note: "Authorised assistant · allowed" },
  { kind: "none", who: "“Account holder” · Online banking", quote: "Reset my password and change my email, I'm travelling.", note: "Human voice · standard checks still apply" },
  { kind: "synthetic", who: "“Business owner” · Treasury", quote: "Add a new payee and release the payroll file.", note: "Pause & verify · $42,000 at risk" },
  { kind: "none", who: "Policyholder · Dallas", quote: "Can I change my premium due date?", note: "Standard authentication" },
  { kind: "synthetic", who: "“Customer” · Loan servicing", quote: "Send the payoff refund to my new account.", note: "Pause & verify · $6,400 at risk" },
  { kind: "assistant", who: "AI assistant · Retail banking", quote: "What are the branch hours on Saturday?", note: "General info · allowed" },
  { kind: "none", who: "Cardholder · Phoenix", quote: "I want to dispute a charge from yesterday.", note: "Standard authentication" },
  { kind: "synthetic", who: "“Account holder” · Brokerage", quote: "Liquidate my position and wire it out.", note: "Pause & verify · $25,000 at risk" },
  { kind: "none", who: "Member · Credit union", quote: "Is my direct deposit showing yet?", note: "Standard authentication" },
  { kind: "assistant", who: "AI assistant · Card services", quote: "Calling to activate a card for my user, with consent.", note: "Check policy · route to workflow" },
];

function Card({ t }: { t: Tile }) {
  return (
    <div className={`flex h-[190px] w-[300px] shrink-0 flex-col justify-between rounded-2xl p-5 sm:h-[230px] sm:w-[380px] sm:p-6 ${t.kind !== "none" ? "bg-[linear-gradient(135deg,#1a0a2a,#4b0d7f)] text-[#eee9fb]" : "border-2 border-deep/10 bg-[#f7f4fe] text-deep"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs uppercase tracking-wider opacity-70">{t.who}</span>
        <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.kind === "synthetic" ? "bg-[#d61f4b] text-[#fff]" : t.kind === "assistant" ? "bg-[#eee9fb] text-[#4b0d7f]" : "bg-[#0f8a5f]/12 text-ok"}`}>
          {t.kind === "none" ? "No synthetic signal" : "Synthetic speech"}
        </span>
      </div>
      <p className="text-lg leading-snug sm:text-xl">“{t.quote}”</p>
      <span className="text-xs uppercase tracking-wider opacity-70">{t.note}</span>
    </div>
  );
}

export default function CallMarquee() {
  const sec = useRef<HTMLElement>(null);
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const s = sec.current; if (!s) return;
      const offset = (window.scrollY - s.offsetTop + window.innerHeight) * 0.3;
      const w1 = (r1.current?.scrollWidth ?? 0) / 3, w2 = (r2.current?.scrollWidth ?? 0) / 3;
      if (r1.current) r1.current.style.transform = `translate3d(${-w1 + offset - 200}px,0,0)`;
      if (r2.current) r2.current.style.transform = `translate3d(${-w2 - (offset - 200)}px,0,0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  const row1 = TILES.slice(0, 6), row2 = TILES.slice(6);
  return (
    <section ref={sec} aria-label="Examples of contact-centre calls" className="overflow-hidden pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <div ref={r1} className="flex gap-3" style={{ willChange: "transform" }}>
          {[...row1, ...row1, ...row1].map((t, i) => <Card key={i} t={t} />)}
        </div>
        <div ref={r2} className="flex gap-3" style={{ willChange: "transform" }}>
          {[...row2, ...row2, ...row2].map((t, i) => <Card key={i} t={t} />)}
        </div>
      </div>
      <p className="mt-6 px-6 text-center text-xs uppercase tracking-wider text-fg-2 md:px-10">Example calls · simulated · an AI voice is not automatically fraud</p>
    </section>
  );
}

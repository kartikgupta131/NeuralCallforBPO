// Hero: headline and calls to action on the left; a portrait that dissolves
// into synthetic pixels on the right.
// The background uses soft violet and pink light that matches the Vesper palette.
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import PixelFace from "../components/PixelFace";
import { Magnetic } from "../components/ui";

// Local copy first (public/media/portrait.png); the hosted Runway copy is the fallback.
const PORTRAIT = [
  `${import.meta.env.BASE_URL}media/portrait.png`,
  "https://dnznrvs05pmza.cloudfront.net/gemini/gemini-3-pro-image/images/8fc959ba-3321-4bb6-8476-eb70ee92793a/42e555e3-1517-4d99-827c-849e395c4973/Studio_portrait_photograph_of_a_fictional_young_woman_with_l.png?_jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJrZXlIYXNoIjoiYmM3NzU4NTA1MDQ4NDQ4NiIsImJ1Y2tldCI6InJ1bndheS10YXNrLWFydGlmYWN0cyIsInN0YWdlIjoicHJvZCIsImV4cCI6MTc5NzI1MDAwMH0.XWTDQZ6hWCS8L7NxRVk3eFrK8v47fT0ZsfMAwFcyWW8",
];

const EASE = [0.16, 1, 0.3, 1] as const;
function Fade({ delay, y = 24, children, className = "" }: { delay: number; y?: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? { opacity: 0 } : { opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

const LABELS = [
  { t: "AI-generated patterns", top: "14%" },
  { t: "Synthetic artifacts", top: "40%" },
  { t: "Deepfake detected", top: "66%" },
];

export default function Hero({ onDemo }: { onDemo: () => void }) {
  return (
    <section id="top" className="hero-bg relative overflow-x-clip pb-14 pt-28 sm:pt-32 lg:pb-20">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-10">
        {/* copy */}
        <div className="relative z-10 min-w-0">
          <Fade delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-[rgb(255_255_255/0.7)] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-cyan backdrop-blur sm:text-xs">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e64db3] opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-[#e64db3]" /></span>
              Real-time synthetic voice intelligence
            </span>
          </Fade>
          <Fade delay={0.15} y={36}>
            <h1 className="hero-heading mt-6 font-black uppercase leading-[0.9] tracking-[-0.02em]" style={{ fontSize: "clamp(2.3rem, 4.7vw, 5rem)" }}>
              <span className="block">Real call.</span>
              <span className="block">Fake voice.</span>
              <span className="block">Real</span>
              <span className="block">consequences.</span>
            </h1>
          </Fade>
          <Fade delay={0.3}>
            <p className="mt-6 max-w-[520px] font-light leading-relaxed text-deep" style={{ fontSize: "clamp(1rem, 1.35vw, 1.2rem)" }}>
              Empower your contact centre with real-time synthetic voice intelligence. Identify potentially AI-generated callers before sensitive business decisions are made.
            </p>
          </Fade>
          <Fade delay={0.42} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic href="#simulator">Experience live demo</Magnetic>
            <Magnetic variant="ghost" href="#roi">Calculate your ROI</Magnetic>
          </Fade>
          <Fade delay={0.5} className="mt-5">
            <button type="button" onClick={onDemo} className="text-sm font-medium uppercase tracking-widest text-cyan underline-offset-4 hover:underline">
              Book a 15-minute evaluation →
            </button>
          </Fade>
          <Fade delay={0.6} className="mt-8 flex items-start gap-2.5 text-sm text-fg-2">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-ok" />
            <span>Neural Defend ranked #1 of 28 systems in an independent audio-deepfake benchmark (Podonos): 99.93% accuracy.</span>
          </Fade>
        </div>

        {/* portrait */}
        <Fade delay={0.25} y={40} className="relative mx-auto w-full max-w-[560px]">
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-[radial-gradient(closest-side,rgb(136_20_214/0.28),transparent)] blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-[rgb(136_20_214/0.15)] bg-[rgb(255_255_255/1)] shadow-[0_30px_80px_-30px_rgb(54_13_88/0.45)] sm:rounded-[40px]">
            <PixelFace srcs={PORTRAIT} />
            {/* scan brackets */}
            <div aria-hidden className="pointer-events-none absolute left-[26%] top-[16%] h-[40%] w-[46%]">
              {["left-0 top-0 border-l-[3px] border-t-[3px]", "right-0 top-0 border-r-[3px] border-t-[3px]", "left-0 bottom-0 border-l-[3px] border-b-[3px]", "right-0 bottom-0 border-r-[3px] border-b-[3px]"].map((c) => (
                <span key={c} className={`absolute size-7 border-[#5b3df5] shadow-[0_0_14px_#8814d6] sm:size-9 ${c}`} />
              ))}
            </div>
            {/* labels */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 right-3 w-[34%] sm:right-5">
              {LABELS.map((l, i) => (
                <motion.div key={l.t} className="absolute right-0 flex items-center gap-2" style={{ top: l.top }}
                  initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.25, duration: 0.6, ease: EASE }}>
                  <span className="hidden h-px w-6 bg-[#8814d6] sm:block" />
                  <span className="size-1.5 rounded-full bg-[#8814d6] shadow-[0_0_8px_#8814d6]" />
                  <span className="rounded bg-[rgb(255_255_255/0.85)] px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase leading-tight tracking-wider text-deep sm:text-[10px]">{l.t}</span>
                </motion.div>
              ))}
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-[rgb(255_255_255/0.9)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-2 sm:bottom-4 sm:left-4">
              AI-generated portrait · not a real person
            </span>
          </div>
        </Fade>
      </div>
    </section>
  );
}

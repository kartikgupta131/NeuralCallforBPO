// Vesper "Projects" stacking cards, used for Why now: three sticky cards that
// scale down slightly as the next one slides over them.
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ExternalLink } from "lucide-react";

const PINDROP = "Pindrop 2025 Voice Intelligence & Security Report, cited in Neural Defend's brief";
const CARDS = [
  {
    n: "01", cat: "Contact centres", title: "They're the front line", src: { label: "Pindrop 2025", href: "" , note: PINDROP },
    tiles: [
      { big: "46 sec", small: "how often a fraud attempt hits a US contact centre" },
      { big: "1,300%", small: "rise in deepfake fraud attempts in 2024" },
      { big: "149% · 475%", small: "growth in synthetic voice attacks in banking · in insurance" },
    ],
  },
  {
    n: "02", cat: "Synthetic voices", title: "They sound human now", src: { label: "Neural Defend brief", href: "", note: "Shared by Neural Defend for The Next Bet" },
    tiles: [
      { big: "Minutes", small: "to clone a voice from a short public video or voice note" },
      { big: "$25M", small: "lost by a company in Hong Kong to one deepfake call in 2024" },
      { big: "Not all AI is fraud", small: "authorised AI assistants call too, so the signal has to inform a decision, not make it" },
    ],
  },
  {
    n: "03", cat: "Detection", title: "Accurate enough to trust", src: { label: "Podonos", href: "https://www.podonos.com/blog/audio-deepfake-detection-benchmark-neural-defend-leads", note: "" },
    tiles: [
      { big: "#1 of 28", small: "Neural Defend in an independent audio-deepfake test" },
      { big: "99.93%", small: "accuracy: 3 mistakes in 4,524 clips" },
      { big: "0.1%", small: "of real voices wrongly flagged, so genuine callers aren't held up" },
    ],
  },
];

function Card({ c, i, progress, total }: { c: (typeof CARDS)[number]; i: number; progress: MotionValue<number>; total: number }) {
  const target = 1 - (total - 1 - i) * 0.03;
  const isDesktop = typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  return (
    <div className="mb-4 flex items-start justify-center md:sticky md:top-32 md:mb-0 md:h-[85vh]">
      <motion.article style={{ scale: isDesktop ? scale : 1, top: isDesktop ? i * 28 : 0 }}
        className="relative w-full max-w-6xl origin-top rounded-[40px] border-2 border-deep bg-ink p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4">
          <div className="flex items-end gap-4 sm:gap-6">
            <span className="font-black leading-[0.8] text-deep" style={{ fontSize: "clamp(3rem, 9vw, 120px)" }}>{c.n}</span>
            <div>
              <p className="text-xs uppercase tracking-widest text-fg-2 sm:text-sm">{c.cat}</p>
              <h3 className="font-semibold uppercase text-deep" style={{ fontSize: "clamp(1.2rem, 2.6vw, 2.4rem)" }}>{c.title}</h3>
            </div>
          </div>
          {c.src.href ? (
            <a href={c.src.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-deep px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-deep transition-colors hover:bg-deep/10 sm:px-8 sm:py-3 sm:text-sm">
              Source: {c.src.label} <ExternalLink size={14} />
            </a>
          ) : (
            <span title={c.src.note} className="inline-flex items-center gap-2 rounded-full border-2 border-deep px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-deep sm:px-8 sm:py-3 sm:text-sm">
              Source: {c.src.label}
            </span>
          )}
        </div>
        <div className="mt-5 grid gap-3 sm:mt-6 md:grid-cols-[2fr_3fr]">
          <div className="grid gap-3">
            {c.tiles.slice(0, 2).map((t, k) => (
              <div key={k} className={`flex flex-col justify-end rounded-[28px] p-5 sm:rounded-[40px] sm:p-7 ${k === 0 ? "bg-[linear-gradient(135deg,#360d58,#8814d6)] text-[#eee9fb]" : "bg-[#e4dcf7] text-deep"}`}
                style={{ minHeight: k === 0 ? "clamp(120px, 14vw, 200px)" : "clamp(120px, 14vw, 200px)" }}>
                <p className="font-black leading-none" style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}>{t.big}</p>
                <p className="mt-2 text-sm leading-snug opacity-80 sm:text-base">{t.small}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-end rounded-[28px] bg-[linear-gradient(160deg,#1a0a2a_0%,#4b0d7f_60%,#e64db3_130%)] p-6 text-[#eee9fb] sm:rounded-[40px] sm:p-9" style={{ minHeight: "clamp(200px, 24vw, 412px)" }}>
            <p className="font-black leading-none" style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}>{c.tiles[2].big}</p>
            <p className="mt-3 max-w-md text-base leading-snug opacity-85 sm:text-lg">{c.tiles[2].small}</p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function WhyNow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="why-now" className="px-5 pt-20 sm:px-8 md:px-10 md:pt-28">
      <motion.h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7 }}>
        Why now
      </motion.h2>
      <div ref={ref} className="mt-10 md:mt-16">
        {CARDS.map((c, i) => <Card key={c.n} c={c} i={i} progress={scrollYProgress} total={CARDS.length} />)}
      </div>
      <p className="mx-auto max-w-3xl pb-10 text-center text-sm text-fg-2">Industry figures from the Pindrop 2025 Voice Intelligence & Security Report, as shared in Neural Defend's brief, and the Podonos benchmark. Detection accuracy was measured on English benchmark clips, not live phone audio.</p>
    </section>
  );
}

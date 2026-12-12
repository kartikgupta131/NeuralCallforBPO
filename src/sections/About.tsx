// Vesper "About" section for NeuroCall: big gradient heading, a paragraph that
// lights up letter by letter as you scroll, four glossy props sliding in from the sides.
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { Magnetic } from "../components/ui";
import { CardProp, HandsetProp, HeadsetProp, LockProp } from "../components/Props";

const TEXT = "Your agents talk to thousands of callers a day, and AI voices now sound human. NeuroCall adds one signal to the call: whether the voice itself shows signs of being AI-generated. Your existing verification still decides what happens next. Detect the artificial. Protect the decision.";

function Side({ children, x, delay, className }: { children: React.ReactNode; x: number; delay: number; className: string }) {
  return (
    <motion.div aria-hidden className={`pointer-events-none absolute ${className}`}
      initial={{ opacity: 0, x }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] }}>
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}>{children}</motion.div>
    </motion.div>
  );
}

function Char({ c, i, total, p }: { c: string; i: number; total: number; p: MotionValue<number> }) {
  const start = i / total - 0.1, end = i / total + 0.05;
  const o = useTransform(p, [start, end], [0.2, 1]);
  return (
    <span className="relative">
      <span className="invisible">{c}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity: o }}>{c}</motion.span>
    </span>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const words = TEXT.split(" ");
  const total = TEXT.length;
  let idx = 0;
  return (
    <section id="why-it-matters" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip px-5 py-20 sm:px-8 md:px-10">
      <Side x={-80} delay={0.1} className="left-[1%] top-[4%] w-[110px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"><HeadsetProp /></Side>
      <Side x={-80} delay={0.25} className="bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[150px] md:left-[10%] md:w-[190px]"><CardProp /></Side>
      <Side x={80} delay={0.15} className="right-[1%] top-[4%] w-[90px] sm:right-[2%] sm:w-[130px] md:right-[4%] md:w-[170px]"><LockProp /></Side>
      <Side x={80} delay={0.3} className="bottom-[8%] right-[3%] w-[100px] sm:right-[6%] sm:w-[150px] md:right-[10%] md:w-[190px]"><HandsetProp /></Side>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <motion.h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}>
            Why it matters
          </motion.h2>
          <p ref={ref} className="max-w-[580px] text-center font-medium leading-relaxed text-deep" style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}>
            {reduce ? TEXT : words.map((w, wi) => {
              const chars = (w + (wi < words.length - 1 ? " " : "")).split("");
              return (
                <span key={wi} className="inline-block whitespace-pre">
                  {chars.map((c) => { const i = idx++; return <Char key={i} c={c} i={i} total={total} p={scrollYProgress} />; })}
                </span>
              );
            })}
          </p>
        </div>
        <Magnetic href="#simulator">Experience live demo</Magnetic>
      </div>
    </section>
  );
}

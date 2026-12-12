import { motion } from "framer-motion";
import { Magnetic } from "../components/ui";

export default function FinalCta({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="flex flex-col items-center px-5 pb-28 pt-24 text-center sm:px-8 md:px-10 md:pt-32">
      <motion.h2 className="hero-heading font-black uppercase leading-[0.9] tracking-tight" style={{ fontSize: "clamp(2.2rem, 7vw, 110px)" }}
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7 }}>
        Detect the artificial.<br />Protect the decision.
      </motion.h2>
      <motion.p className="mt-8 max-w-xl font-light text-deep" style={{ fontSize: "clamp(1rem, 1.8vw, 1.3rem)" }}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
        Give your agents a real-time signal when a caller's voice looks AI-generated, and keep your existing verification in charge of the decision.
      </motion.p>
      <motion.div className="mt-12 flex flex-wrap justify-center gap-4"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
        <Magnetic onClick={onDemo}>Book a 15-minute evaluation</Magnetic>
        <Magnetic variant="ghost" href="#simulator">Experience live demo</Magnetic>
      </motion.div>
    </section>
  );
}

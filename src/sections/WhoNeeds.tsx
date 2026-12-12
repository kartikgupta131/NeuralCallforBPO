// Vesper "Services" band: who the solution is for at a US financial-services BPO.
import { motion } from "framer-motion";

const ITEMS = [
  { name: "Head of Fraud & Risk Operations", tag: "Primary buyer", d: "Owns the losses when an account takeover slips through. Gets a new signal on every sensitive call, plus a clean audit trail of what agents did with it." },
  { name: "Head of Contact Centre Operations", tag: "Decision maker", d: "Needs agents to stay fast. A flag appears only when it matters, so genuine callers aren't slowed down." },
  { name: "Chief Operating Officer", tag: "Decision maker", d: "Protects client contracts, SLAs and liability for the banks and insurers the BPO serves." },
  { name: "CISO & Head of Enterprise Technology", tag: "Decision maker", d: "Wants it inside existing telephony, with cloud, private-cloud or on-premises deployment options." },
  { name: "Agents & supervisors", tag: "End users", d: "Customer support executives get a clear alert in the console and a simple rule: pause and verify, or continue." },
];

export default function WhoNeeds() {
  return (
    <section id="who" className="band-dark rounded-t-[40px] px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <motion.h2 className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#eee9fb] sm:mb-20 md:mb-28" style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0 }} transition={{ duration: 0.7 }}>
        Who it's for
      </motion.h2>
      <p className="mx-auto -mt-8 mb-14 max-w-2xl text-center font-light leading-relaxed text-[#eee9fb]/70 sm:-mt-10 md:-mt-16 md:mb-20" style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.25rem)" }}>
        US financial-services BPOs and outsourced contact centres handling banking, card, insurance and account-servicing calls.
      </p>
      <ol className="mx-auto max-w-5xl">
        {ITEMS.map((it, i) => (
          <motion.li key={it.name} className="flex items-start gap-6 border-t border-[#eee9fb]/15 py-8 sm:gap-10 sm:py-10 md:py-12"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "50px", amount: 0 }} transition={{ duration: 0.7, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}>
            <span className="font-black leading-none text-[#eee9fb]" style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}>{String(i + 1).padStart(2, "0")}</span>
            <div className="pt-1 sm:pt-3">
              <p className="text-[11px] uppercase tracking-widest text-[#e64db3] sm:text-xs">{it.tag}</p>
              <h3 className="font-medium uppercase text-[#eee9fb]" style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}>{it.name}</h3>
              <p className="mt-2 max-w-2xl font-light leading-relaxed text-[#eee9fb]/60" style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}>{it.d}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

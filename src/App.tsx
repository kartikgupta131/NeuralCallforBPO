import { useCallback, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ExternalLink, Phone } from "lucide-react";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Modal } from "./components/ui";
import PageShell from "./components/PageShell";
import Hero from "./sections/Hero";
import VideoSlot from "./sections/VideoSlot";
import CallMarquee from "./sections/CallMarquee";
import About from "./sections/About";
import WhoNeeds from "./sections/WhoNeeds";
import Simulator from "./sections/Simulator";
import RealData from "./sections/RealData";
import LossCalculator from "./sections/LossCalculator";
import WhyNow from "./sections/WhyNow";
import HowItWorks from "./sections/HowItWorks";
import Benchmark from "./sections/Benchmark";
import FinalCta from "./sections/FinalCta";
import { LINKS } from "./lib/data";
import { usePath, navigate } from "./lib/router";
import { OpsProvider } from "./lib/ops";

type ModalKey = "eval" | "team" | "about" | "privacy" | null;

export default function App() {
  const [modal, setModal] = useState<ModalKey>(null);
  const close = useCallback(() => setModal(null), []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const path = usePath();
  const book = () => setModal("eval");

  return (
    <OpsProvider>
      <div className="noise">
        <SmoothScroll />
        <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan via-blue to-violet" />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <Navbar onDemo={book} />
        <main id="main" key={path}>
          {path === "/proof" ? (
            <PageShell title="Independent Proof" next={{ label: "Experience the live demo", href: "/#simulator" }}>
              <Benchmark />
            </PageShell>
          ) : (
            <>
              <Hero onDemo={book} />
              <VideoSlot />
              <CallMarquee />
              <About />
              <WhoNeeds />
              <div className="relative z-10 -mt-10 rounded-t-[40px] bg-ink sm:-mt-12 sm:rounded-t-[50px] md:-mt-14 md:rounded-t-[60px]">
                <Simulator />
                <RealData />
              </div>
              <LossCalculator onBook={book} />
              <WhyNow />
              <HowItWorks />
              <FinalCta onDemo={book} />
            </>
          )}
        </main>
        <Footer onAbout={() => setModal("about")} onContact={() => setModal("team")} onPrivacy={() => setModal("privacy")} />

        <Modal open={modal === "eval"} onClose={close} title="Book a 15-minute evaluation">
          <p>This site is a student concept built on Neural Defend's NeuroCall, so it doesn't take bookings or collect your details.</p>
          <p>For a real evaluation, contact Neural Defend about NeuroCall. In 15 minutes, a fraud or contact-centre lead can see how the signal would sit in their agents' workflow.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={LINKS.neuralDefend} target="_blank" rel="noopener noreferrer" className="pill-grad inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium">See NeuroCall on neuraldefend.com <ExternalLink size={14} /></a>
            <button type="button" onClick={() => { close(); setTimeout(() => navigate("/#simulator"), 200); }} className="rounded-full border-2 border-deep px-5 py-2.5 text-sm">Try the live demo</button>
          </div>
        </Modal>
        <Modal open={modal === "team"} onClose={close} title="Contact us">
          <p>We're <strong className="text-fg">Team Paradox (SSAHE-04)</strong>, a student team at The Next Bet hackathon in Tumkur, working on Neural Defend's go-to-market brief.</p>
          <div>
            <p className="text-xs uppercase tracking-widest text-fg-2">Team members</p>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {["Himanshu Kashyap", "Kartik Gupta", "Aavani Jith", "Sahil Kumar", "Swayambhu Babar"].map((n) => (
                <li key={n} className="flex items-center gap-2 text-fg"><span className="size-1.5 rounded-full bg-cyan" />{n}</li>
              ))}
            </ul>
          </div>
          <a href="tel:+916367175523" className="pill-grad inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"><Phone size={15} /> +91 63671 75523</a>
          <p>Or find us at our desk during the event. We'd love feedback from anyone who runs a contact centre or a fraud team.</p>
        </Modal>
        <Modal open={modal === "about"} onClose={close} title="About this concept">
          <p>We're bringing NeuroCall to US financial-services BPOs: outsourced contact centres that handle banking, card, insurance and account-servicing calls.</p>
          <p>NeuroCall detects indicators of AI-generated speech. It does not verify identity or decide whether a request is fraud; the BPO's existing procedures do that. The call simulator on this site is scripted and simulated; the deepfake and voice-cloning figures in "Real data" link to their published sources.</p>
          <p>Not an official Neural Defend website.</p>
        </Modal>
        <Modal open={modal === "privacy"} onClose={close} title="Privacy">
          <p>This site collects no personal data, sets no cookies and has no forms. The simulator runs entirely in your browser and resets when you reload.</p>
          <p>No audio is recorded or analysed. All callers, call IDs and amounts are made up.</p>
        </Modal>
      </div>
    </OpsProvider>
  );
}

import { Logo } from "./Logo";
import { navigate } from "../lib/router";

export default function Footer({ onAbout, onContact, onPrivacy }: { onAbout: () => void; onContact: () => void; onPrivacy: () => void }) {
  const links: [string, () => void][] = [
    ["Live demo", () => navigate("/#simulator")],
    ["Real data", () => navigate("/#data")],
    ["ROI calculator", () => navigate("/#roi")],
    ["Who it's for", () => navigate("/#who")],
    ["Independent Proof", () => navigate("/proof")],
    ["About Us", onAbout],
    ["Contact us", onContact],
    ["Privacy Policy", onPrivacy],
  ];
  return (
    <footer id="about" className="border-t border-white/5 px-5 py-16 sm:px-8">
      <div className="container-x grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-[15px] text-fg-2">Detect the artificial. Protect the decision.</p>
          <p className="mt-6 max-w-lg text-xs leading-relaxed text-fg-2/80">
            About this site: a go-to-market concept that brings Neural Defend's NeuroCall to US financial-services BPOs, made by a student team at The Next Bet hackathon in Tumkur. It is not an official Neural Defend website. The call simulator is simulated and labelled; deepfake and voice-cloning figures link to their published sources.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-3 self-start text-sm">
          {links.map(([l, f]) => (
            <button key={l} type="button" onClick={f} className="w-fit text-left text-fg-2 transition-colors hover:text-cyan">{l}</button>
          ))}
        </nav>
      </div>
      <div className="container-x mt-12 flex flex-wrap justify-between gap-3 border-t border-white/5 pt-6 text-xs text-fg-2/70">
        <p>© 2026 Concept by Team Paradox (SSAHE-04) at The Next Bet. Neural Defend and NeuroCall belong to Neural Defend.</p>
        <p>Detection figures: Podonos benchmark · industry figures: Pindrop 2025 report</p>
      </div>
    </footer>
  );
}

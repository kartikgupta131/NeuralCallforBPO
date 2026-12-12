// Real data: deepfake video and voice-cloning figures ONLY, each linked to
// where it was published. No general fraud or cybercrime totals.
import { motion, useReducedMotion } from "framer-motion";
import { Bot, ExternalLink, Mic, Video } from "lucide-react";
import { Reveal, SplitHeading } from "../components/ui";

type Src = { label: string; href: string };
const SRC: Record<string, Src> = {
  surfshark: { label: "Surfshark deepfake fraud research", href: "https://surfshark.com/research/chart/deepfake-fraud-origins" },
  arup: { label: "Fortune / CNN, May 2024", href: "https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/" },
  pindrop: { label: "Pindrop 2025 Voice Intelligence & Security Report", href: "https://www.webull.com/news/12977613328671744" },
  pindropPdf: { label: "Pindrop, Deepfake Threat Playbook (2025)", href: "https://www.pindrop.com/wp-content/uploads/2025/10/What-Agentic-AI-Means-for-the-Future-of-Fraud_-Guide_April_2025.pdf" },
  mcafee: { label: "McAfee AI voice scam study (7,000 people)", href: "https://www.mcafee.com/en-us/ai-news/ai-voice-scam.html" },
  mcafeeLoss: { label: "McAfee, Beware the Artificial Impostor", href: "https://www.mcafee.com/blogs/privacy-identity-protection/artificial-imposters-cybercriminals-turn-to-ai-voice-cloning-for-a-new-breed-of-scam/" },
  fbi: { label: "FBI public service announcement, May 2025", href: "https://www.bleepingcomputer.com/news/security/fbi-us-officials-targeted-in-voice-deepfake-attacks-since-april/" },
  agents: { label: "Pindrop, Press 1 If You're a Robot (2026)", href: "https://www.pindrop.com/resources/article/press-1-if-you-are-a-robot" },
  agents2: { label: "Pindrop, Do You Know Your AI Voice Agent? (2026)", href: "https://www.pindrop.com/resources/article/know-your-agent-phone-channel" },
};

type Tile = { kind: "video" | "voice"; big: string; text: string; src: Src; hot?: boolean };
const TILES: Tile[] = [
  { kind: "video", big: "$25.6M", text: "wired by an Arup finance employee in Hong Kong after a video call where the “CFO” and colleagues were all deepfakes: 15 transfers to 5 accounts.", src: SRC.arup, hot: true },
  { kind: "voice", big: "+1,300%", text: "rise in deepfake fraud in 2024, from Pindrop's analysis of more than 1.2 billion customer calls.", src: SRC.pindrop, hot: true },
  { kind: "voice", big: "+149%", text: "increase in synthetic voice attacks at banks in 2024, and +475% at insurance companies.", src: SRC.pindrop },
  { kind: "voice", big: "1 in 106", text: "contact-centre calls contained synthetic audio, according to Pindrop data.", src: SRC.pindropPdf },
  { kind: "voice", big: "3 seconds", text: "of audio was enough for a free tool to clone a voice with an 85% match, in McAfee's tests.", src: SRC.mcafee },
  { kind: "voice", big: "70%", text: "of people weren't confident they could tell a cloned voice from the real one.", src: SRC.mcafee },
  { kind: "voice", big: "1 in 4", text: "people had experienced an AI voice-cloning scam or knew someone who had. Of those who got a cloned-voice message, 77% lost money.", src: SRC.mcafeeLoss },
  { kind: "voice", big: "FBI alert", text: "Since April 2025, criminals have sent AI-generated voice messages impersonating senior US officials.", src: SRC.fbi },
];

// Surfshark: reported global losses from deepfake-enabled fraud (video and voice), $ millions
const YEARS = [
  { y: "2020–23", sub: "combined", v: 83 },
  { y: "2024", sub: "", v: 335 },
  { y: "2025", sub: "", v: 2520 },
];
const fmt = (m: number) => (m >= 1000 ? `$${(m / 1000).toFixed(2)}B` : `$${m}M`);

export default function RealData() {
  const reduce = useReducedMotion();
  const max = 2600;
  return (
    <section id="data" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Real data · deepfakes &amp; voice cloning</p></Reveal>
        <SplitHeading text={"Fake voices. {Real losses.}"} className="h2 mt-4" />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-fg-2">
            Only deepfake video, voice-cloning and AI-agent caller figures, each linked to its source.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          {/* chart */}
          <Reveal className="lg:sticky lg:top-28">
            <figure className="glass flex flex-col rounded-[32px] p-6 sm:p-8">
              <figcaption className="text-xs uppercase tracking-widest text-fg-2">Reported losses to deepfake-enabled fraud, worldwide</figcaption>
              <div className="mt-6 flex h-[190px] items-end gap-5 sm:h-[210px] sm:gap-8" role="img" aria-label="Deepfake fraud losses: 2020 to 2023 combined $83 million, 2024 $335 million, 2025 $2.52 billion">
                {YEARS.map((d, i) => {
                  const last = i === YEARS.length - 1;
                  return (
                    <div key={d.y} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <span className={`font-display text-base font-semibold sm:text-lg ${last ? "text-cyan" : "text-deep"}`}>{fmt(d.v)}</span>
                      <motion.div
                        className={`w-full rounded-t-xl ${last ? "bg-[linear-gradient(180deg,#e64db3,#8814d6)]" : "bg-[linear-gradient(180deg,#c9b3ee,#a37ad9)]"}`}
                        style={{ height: `${Math.max(1.5, (d.v / max) * 100)}%`, transformOrigin: "bottom" }}
                        initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
                      />
                      <span className="text-center text-xs leading-tight text-fg-2">{d.y}{d.sub && <><br />{d.sub}</>}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 text-sm text-fg-2">
                7.5× more in 2025 than in 2024. Covers deepfake video and cloned-voice fraud reported in 51 countries.{" "}
                <a className="text-cyan underline-offset-4 hover:underline" href={SRC.surfshark.href} target="_blank" rel="noopener noreferrer">Source: {SRC.surfshark.label}</a>
              </p>
            </figure>
          </Reveal>

          {/* tiles */}
          <div className="grid gap-4 sm:grid-cols-2">
            {TILES.map((t, i) => {
              const Icon = t.kind === "video" ? Video : Mic;
              return (
                <Reveal key={t.big} delay={0.04 * i}>
                  <div className={`flex h-full flex-col justify-between rounded-[28px] p-5 ${t.hot ? "bg-[linear-gradient(135deg,#1a0a2a,#4b0d7f)] text-[#eee9fb]" : "glass"}`}>
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className={`font-display text-3xl font-extrabold tracking-tight ${t.hot ? "text-[#f39bd6]" : "text-cyan"}`}>{t.big}</p>
                        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${t.hot ? "bg-[rgb(255_255_255/0.12)] text-[#eee9fb]" : "bg-[rgb(136_20_214/0.08)] text-cyan"}`}>
                          <Icon size={11} /> {t.kind === "video" ? "Deepfake video" : "Voice clone"}
                        </span>
                      </div>
                      <p className={`mt-2 text-sm leading-relaxed ${t.hot ? "text-[#eee9fb]/85" : "text-fg-2"}`}>{t.text}</p>
                    </div>
                    <a href={t.src.href} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider underline-offset-4 hover:underline ${t.hot ? "text-[#eee9fb]/70" : "text-fg-2"}`}>
                      {t.src.label} <ExternalLink size={11} />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* AI agents calling contact centres */}
        <Reveal delay={0.05}>
          <div className="mt-4 grid gap-6 rounded-[32px] bg-[linear-gradient(135deg,#1a0a2a,#4b0d7f)] p-6 text-[#eee9fb] sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(255_255_255/0.12)] px-2.5 py-1 text-[10px] uppercase tracking-wider"><Bot size={12} /> AI agents calling contact centres</span>
              <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-[#f39bd6] sm:text-6xl">1.88M</p>
              <p className="mt-2 leading-relaxed text-[#eee9fb]/85">confirmed AI-agent interactions with contact centres in about three months (July to October 2026), across banking, insurance, healthcare and retail.</p>
              <p className="mt-3 text-sm text-[#eee9fb]/70">Separately, Pindrop reports AI-powered attacks up nearly 2,310% since late 2024.</p>
            </div>
            <div>
              <div className="flex h-12 overflow-hidden rounded-2xl" role="img" aria-label="94% good AI agents, 6% malicious">
                <motion.div className="flex min-w-0 shrink items-center truncate bg-[rgb(255_255_255/0.16)] px-4 text-sm font-semibold" style={{ width: "94%" }}
                  initial={reduce ? false : { width: "0%" }} whileInView={{ width: "94%" }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}>
                  94% good agents
                </motion.div>
                <div className="flex min-w-[48px] flex-1 items-center justify-center bg-[#e64db3] text-sm font-bold">6%</div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[rgb(255_255_255/0.08)] p-4">
                  <p className="font-display text-2xl font-bold">≈1.77M</p>
                  <p className="mt-1 text-sm text-[#eee9fb]/75">good AI agents: assistants acting for real customers. An AI voice is not automatically fraud.</p>
                </div>
                <div className="rounded-2xl bg-[rgb(230_77_179/0.18)] p-4">
                  <p className="font-display text-2xl font-bold text-[#f39bd6]">≈113,000</p>
                  <p className="mt-1 text-sm text-[#eee9fb]/75">malicious AI agents: probing for account details, attempting takeovers and refund fraud.</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#eee9fb]/60">≈ counts are our calculation: 94% and 6% of 1.88M.</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {[SRC.agents, SRC.agents2].map((x) => (
                  <a key={x.href} href={x.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#eee9fb]/70 underline-offset-4 hover:underline">{x.label} <ExternalLink size={11} /></a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-3xl text-sm text-fg-2">
            How to read these: Surfshark compiles publicly reported deepfake incidents, so real losses are likely higher. Pindrop's figures come from calls its own customers receive. McAfee's are from a 2023 global survey of 7,000 people and its own lab tests.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

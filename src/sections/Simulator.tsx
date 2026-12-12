// ============================================================
// Live Call Simulator – how a NeuroCall signal fits a BPO workflow.
// DETERMINISTIC: each scenario has a scripted result. It does not
// analyse audio and is not connected to the NeuroCall API.
// NeuroCall's job ends at the voice signal; the agent and the BPO's
// existing procedures decide what happens next.
// ============================================================
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot, CheckCircle2, Info, Volume2, VolumeX, Loader2, PauseCircle, Phone, PhoneOff, RotateCcw, ShieldAlert, ShieldCheck, ShieldQuestion, User, UserX, Workflow, XCircle,
} from "lucide-react";
import { useOps, usd, type Voice } from "../lib/ops";
import { Reveal, SplitHeading } from "../components/ui";

type Act = "continue" | "escalate" | "automate";
type Tone = "good" | "neutral" | "bad";
type Outcome = { tone: Tone; steps: string[]; status: string; avoided: number; label: string; text: string };

type Scenario = {
  key: string; icon: typeof User; title: string; short: string;
  callerId: string; claims: string; category: string; exposure: number; voice: Voice; latency: number;
  lines: string[]; lineAt: number[]; alert: string; recommended: Act[];
  outcomes: Partial<Record<Act, Outcome>>;
};

const SCENARIOS: Scenario[] = [
  {
    key: "genuine", icon: User, title: "Genuine human caller", short: "A real customer with a card question",
    callerId: "+1 (312) 555-0148", claims: "Linda Carter, cardholder", category: "Card declined enquiry", exposure: 0, voice: "none", latency: 0.22,
    lines: [
      "Hi, my card was declined at the grocery store this morning.",
      "I have plenty of balance, so I'm not sure what happened.",
      "Can you check if there's a block on it?",
    ],
    lineAt: [0.2, 4.5, 7.8],
    alert: "No synthetic voice signal. Continue your standard customer authentication as usual.",
    recommended: ["continue"],
    outcomes: {
      continue: { tone: "good", label: "Right call", steps: ["One-time passcode sent to registered phone", "Customer authenticated", "Fraud-rule block explained and lifted"], status: "Standard authentication passed", avoided: 0, text: "No synthetic signal, so standard authentication was all this call needed. Linda is helped in under four minutes." },
      escalate: { tone: "neutral", label: "Safe, but not needed", steps: ["Request paused", "Callback to number on file", "Customer confirms it was her"], status: "Verified by callback", avoided: 0, text: "Nothing wrong with being careful, but with no signal and a low-risk request, standard checks were enough. Extra escalations cost handle time." },
    },
  },
  {
    key: "synthetic", icon: ShieldAlert, title: "Synthetic voice impersonation", short: "An AI voice asks to move money",
    callerId: "+1 (646) 555-0193", claims: "“Robert Hayes”, account holder", category: "Phone number change + wire to new payee", exposure: 9800, voice: "synthetic", latency: 0.18,
    lines: [
      "Hello, this is Robert Hayes. I lost my phone, so please update my number on file.",
      "Then I need to send a wire of $9,800 to my contractor today.",
      "I can give you my date of birth and the last four of my social.",
    ],
    lineAt: [0.1, 5.6, 10.2],
    alert: "Synthetic speech indicators detected. Pause the sensitive request and start independent verification.",
    recommended: ["escalate"],
    outcomes: {
      escalate: { tone: "good", label: "Right call", steps: ["Phone change and wire paused", "Callback to the number already on file", "Real Robert Hayes: “I never called”", "Fraud team blocks the payee"], status: "Callback: customer denied request", avoided: 9800, text: "The flag gave the agent a reason to stop. Independent verification, your existing procedure, confirmed it was not the customer." },
      continue: { tone: "bad", label: "Money lost", steps: ["Date of birth and SSN digits match (stolen data)", "Phone number changed", "One-time passcode goes to the caller's new phone", "Wire released"], status: "Passed with stolen data", avoided: 0, text: "Knowledge questions can be beaten with leaked data. The synthetic-voice flag was the warning sign, and it was skipped." },
      automate: { tone: "bad", label: "Wrong workflow", steps: ["Routed to AI-assistant workflow", "Workflow rejects: not an authorised assistant", "Request bounced back to agent"], status: "Rejected by workflow", avoided: 0, text: "Approved AI-assistant workflows cover authorised assistants and non-sensitive requests. A money movement by an unknown AI voice needs pause-and-verify." },
    },
  },
  {
    key: "assistant", icon: Bot, title: "Legitimate AI assistant", short: "An authorised assistant asks a general question",
    callerId: "+1 (415) 555-0172", claims: "AI assistant for Priya Shah (consent on file)", category: "Claim status (general information)", exposure: 0, voice: "synthetic", latency: 0.2,
    lines: [
      "Hello, I'm an AI assistant calling on behalf of Priya Shah.",
      "She has authorised me to check the status of her insurance claim.",
      "I don't need to change anything, just the current status, please.",
    ],
    lineAt: [0.1, 4.2, 7.5],
    alert: "Synthetic speech detected. An AI voice is not automatically fraud. Check your policy for authorised assistants.",
    recommended: ["automate", "continue"],
    outcomes: {
      automate: { tone: "good", label: "Right call", steps: ["Assistant authorisation found on file", "Routed to approved automated workflow", "Claim status shared (non-sensitive)"], status: "Authorised assistant, consent on file", avoided: 0, text: "NeuroCall correctly flagged an AI voice, and your policy decided it was allowed. Detection and the business decision stay separate." },
      continue: { tone: "good", label: "Fine", steps: ["Assistant authorisation found on file", "Agent gives general information only", "No account changes made"], status: "Authorised assistant, general info only", avoided: 0, text: "Permitted assistance for a non-sensitive request. If the assistant asked to move money, you'd pause and verify." },
      escalate: { tone: "neutral", label: "Not needed", steps: ["Request paused", "Callback to Priya Shah", "Priya: “Yes, that's my assistant”"], status: "Verified by callback (not needed)", avoided: 0, text: "An AI voice doesn't mean fraud. Escalating authorised assistants for general questions slows good customers down." },
    },
  },
  {
    key: "impostor", icon: UserX, title: "Human impersonation", short: "A real person pretends to be someone else",
    callerId: "+1 (213) 555-0164", claims: "“Daniel Brooks”, account holder", category: "Password reset + email change", exposure: 6200, voice: "none", latency: 0.23,
    lines: [
      "Hey, Daniel Brooks here. I'm locked out of online banking.",
      "Can you reset my password and change my email? I'm travelling.",
      "I don't have my old phone with me, so the code won't reach me.",
    ],
    lineAt: [0.3, 3.5, 7.1],
    alert: "No synthetic signal: the voice sounds human. That doesn't prove who the caller is, so your standard checks still apply.",
    recommended: ["continue", "escalate"],
    outcomes: {
      continue: { tone: "good", label: "Right call", steps: ["Knowledge questions: 2 of 3 wrong", "Device and caller ID don't match the profile", "Existing fraud procedure: request declined, fraud team notified"], status: "Knowledge check failed → fraud team", avoided: 6200, text: "Honest limit: NeuroCall raised no flag, because the voice was a real human. Your existing authentication caught the impostor." },
      escalate: { tone: "good", label: "Good instinct", steps: ["Request paused", "Callback to number on file", "Real Daniel Brooks: “That wasn't me”"], status: "Callback: customer denied request", avoided: 6200, text: "The agent's own judgement and your procedure caught this one. NeuroCall only detects synthetic speech; it doesn't detect human impersonation." },
    },
  },
];

const ACTIONS: { key: Act; label: string; icon: typeof User; onlyIfSynthetic?: boolean }[] = [
  { key: "continue", label: "Continue standard verification", icon: ShieldCheck },
  { key: "escalate", label: "Pause & escalate", icon: PauseCircle },
  { key: "automate", label: "Route to approved AI-assistant workflow", icon: Workflow, onlyIfSynthetic: true },
];

type Phase = "idle" | "ringing" | "live" | "ended";

export default function Simulator() {
  const { add, reset: resetOps, mineCount } = useOps();
  const [idx, setIdx] = useState(1);
  const [phase, setPhase] = useState<Phase>("idle");
  const [t, setT] = useState(0);
  const [picked, setPicked] = useState<Act | null>(null);
  const [stepN, setStepN] = useState(0);
  const [loggedId, setLoggedId] = useState<string | null>(null);
  const [score, setScore] = useState<Record<string, Tone>>({});
  const timers = useRef<number[]>([]);
  const s = SCENARIOS[idx];

  // ---------- caller audio ----------
  // 1) the ElevenLabs clip in public/media/calls/<scenario>.mp3, full volume
  // 2) if that file is missing or can't play: the browser's built-in voice
  //    reads the caller's lines, so the call is never silent
  const audio = useRef<HTMLAudioElement | null>(null);
  const clipMissing = useRef(false);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  mutedRef.current = muted;
  const [audioMode, setAudioMode] = useState<"idle" | "clip" | "browser" | "none">("idle");

  const stopAudio = () => {
    const a = audio.current; if (a) { a.pause(); try { a.currentTime = 0; } catch { /* not loaded */ } }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  };

  const speakLines = (sc: Scenario) => {
    if (!("speechSynthesis" in window)) { setAudioMode("none"); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
    const female = /samantha|zira|female|aria|jenny|victoria|karen|moira|google us english/i;
    const male = /daniel|alex|david|male|guy|fred|mark|google uk english male/i;
    const want = sc.key === "genuine" ? female : male;
    const voice = voices.find((v) => want.test(v.name)) ?? voices[0];
    sc.lines.forEach((line) => {
      const u = new SpeechSynthesisUtterance(line);
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? "en-US";
      u.volume = mutedRef.current ? 0 : 1;
      u.rate = sc.key === "assistant" ? 0.95 : 1;
      u.pitch = sc.key === "synthetic" ? 0.9 : 1;
      synth.speak(u);
    });
    setAudioMode("browser");
  };

  const playCaller = (sc: Scenario) => {
    const a = audio.current;
    if (!a || clipMissing.current) { speakLines(sc); return; }
    a.volume = 1;
    a.muted = mutedRef.current;
    a.currentTime = 0;
    a.play().then(() => setAudioMode("clip")).catch(() => speakLines(sc));
  };

  useEffect(() => {
    if (audio.current) audio.current.muted = muted;
    if (muted && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, [muted]);
  useEffect(() => () => stopAudio(), []);
  // warm up the browser voice list (Chrome loads it asynchronously)
  useEffect(() => { if ("speechSynthesis" in window) window.speechSynthesis.getVoices(); }, []);

  const linesShown = phase === "idle" || phase === "ringing" ? 0 : Math.max(1, s.lineAt.filter((x) => x <= t).length);
  const analysing = phase === "live" && t >= 1 && t < 4;
  const resultIn = (phase === "live" && t >= 4) || (phase === "ended" && t >= 4);
  const outcome = picked ? s.outcomes[picked]! : null;

  const clear = () => { timers.current.forEach((x) => clearTimeout(x)); timers.current = []; };
  useEffect(() => () => clear(), []);

  // call clock
  useEffect(() => {
    if (phase !== "live") return;
    const id = window.setInterval(() => setT((v) => +(v + 0.1).toFixed(1)), 100);
    return () => clearInterval(id);
  }, [phase]);

  const resetCall = () => { clear(); stopAudio(); setAudioMode("idle"); setPhase("idle"); setT(0); setPicked(null); setStepN(0); setLoggedId(null); };
  const pick = (i: number) => { if (phase === "live") return; setIdx(i); resetCall(); };

  const start = () => {
    resetCall();
    // load the clip inside the click, so the browser allows it to play
    const sc = s;
    const a = audio.current ?? (audio.current = new Audio());
    clipMissing.current = false;
    a.preload = "auto";
    a.onerror = () => { clipMissing.current = true; };
    a.onended = () => setAudioMode("idle");
    a.src = `${import.meta.env.BASE_URL}media/calls/${sc.key}.mp3`;
    a.load();
    setPhase("ringing");
    timers.current.push(window.setTimeout(() => { setPhase("live"); playCaller(sc); }, 900));
  };

  const log = (act: Act | "ended") => {
    const o = act === "ended" ? null : s.outcomes[act]!;
    const inc = add({
      category: s.category, voice: s.voice,
      verification: o ? o.status : "Call ended before a decision",
      exposure: s.exposure, avoided: o ? o.avoided : 0,
      action: act === "continue" ? "Continued standard verification" : act === "escalate" ? "Paused & escalated" : act === "automate" ? "Routed to AI-assistant workflow" : "Ended, no decision",
      latency: s.latency,
    });
    setLoggedId(inc.id);
  };

  const choose = (a: Act) => {
    if (picked || !resultIn) return;
    setPicked(a);
    const o = s.outcomes[a]!;
    setScore((v) => ({ ...v, [s.key]: o.tone }));
    o.steps.forEach((_, i) => timers.current.push(window.setTimeout(() => setStepN(i + 1), 700 * (i + 1))));
    timers.current.push(window.setTimeout(() => log(a), 700 * o.steps.length + 200));
  };

  const end = () => {
    if (phase !== "live") return;
    setPhase("ended");
    stopAudio();
    if (!picked) log("ended");
  };

  const resetAll = () => { resetCall(); setScore({}); resetOps(); };

  const clock = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const flagged = s.voice === "synthetic";
  const sig = !resultIn
    ? analysing ? { icon: Loader2, cls: "border-cyan/40 bg-cyan/5 text-cyan", head: "Analysing voice…", sub: "Checking for synthetic speech indicators", spin: true }
      : { icon: ShieldQuestion, cls: "border-white/10 bg-white/[.03] text-fg-2", head: phase === "idle" ? "Waiting for a call" : "Listening…", sub: "Detection appears a few seconds into the call", spin: false }
    : flagged ? { icon: ShieldAlert, cls: "border-danger/40 bg-danger/10 text-danger", head: "Synthetic speech indicators detected", sub: `Simulated confidence 0.${s.key === "synthetic" ? "94" : "91"} · latency ${s.latency}s`, spin: false }
      : { icon: ShieldCheck, cls: "border-ok/40 bg-ok/10 text-ok", head: "No synthetic voice signal", sub: `Voice sounds human · latency ${s.latency}s`, spin: false };
  const SigIcon = sig.icon;
  const toneCls: Record<Tone, string> = { good: "border-ok/40 bg-ok/5", neutral: "border-cyan/30 bg-cyan/5", bad: "border-danger/40 bg-danger/5" };

  return (
    <section id="simulator" className="section">
      <div className="container-x">
        <Reveal><p className="eyebrow">Live call simulator</p></Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitHeading text={"Take the call. {You decide.}"} className="h2 mt-5 max-w-3xl" />
          <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 rounded-full border-2 border-deep px-5 py-2.5 text-xs font-medium uppercase tracking-widest hover:bg-deep/10">
            <RotateCcw size={14} /> Reset simulation
          </button>
        </div>
        <Reveal delay={0.1}>
          <p className="lede mt-6">Pick a caller and start the call. NeuroCall gives one signal: whether the voice shows signs of being AI-generated. What happens next is up to your agent and your existing procedures.</p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-fg-2"><Info size={15} className="shrink-0 text-cyan" /> Scripted simulator: results are predefined. No audio is analysed and no NeuroCall API is connected.</p>
          <p className="mt-2 flex items-start gap-2 text-sm text-fg-2"><Volume2 size={15} className="mt-0.5 shrink-0 text-cyan" /> Caller voices are ElevenLabs text-to-speech for fictional callers (or your browser’s built-in voice if a clip is missing). The “human” callers are played by AI voices for this demo.</p>
        </Reveal>

        {/* scenarios */}
        <div role="radiogroup" aria-label="Scenario" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SCENARIOS.map((sc, i) => {
            const on = i === idx;
            const sTone = score[sc.key];
            return (
              <button key={sc.key} type="button" role="radio" aria-checked={on} onClick={() => pick(i)} disabled={phase === "live" && !on}
                className={`relative rounded-3xl border-2 p-5 text-left transition-colors disabled:opacity-50 ${on ? "border-cyan bg-[rgb(255_255_255/0.7)]" : "border-white/10 hover:border-white/30"}`}>
                <div className="flex items-center justify-between">
                  <span className={`grid size-10 place-items-center rounded-xl ${on ? "pill-grad" : "bg-white/5 text-cyan"}`}><sc.icon size={18} /></span>
                  <span className="font-mono text-[11px] text-fg-2">0{i + 1}</span>
                </div>
                <p className="mt-4 font-semibold uppercase leading-tight tracking-wide">{sc.title}</p>
                <p className="mt-1 text-sm text-fg-2">{sc.short}</p>
                {sTone && <span className={`absolute right-4 top-14 ${sTone === "bad" ? "text-danger" : sTone === "good" ? "text-ok" : "text-cyan"}`}>{sTone === "bad" ? <XCircle size={18} /> : <CheckCircle2 size={18} />}</span>}
              </button>
            );
          })}
        </div>

        {/* console */}
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.05fr_1fr]">
          {/* call */}
          <div className="glass rounded-[32px] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-fg-2">
                <span className={`size-2 rounded-full ${phase === "live" ? "animate-pulse bg-ok" : phase === "ringing" ? "animate-ping bg-cyan" : "bg-fg-2/40"}`} />
                {phase === "idle" ? "Agent console · ready" : phase === "ringing" ? "Incoming call…" : phase === "live" ? `Live call · ${clock}` : `Call ended · ${clock}`}
              </span>
              <span className="tag-demo">Simulated</span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-fg-2">{s.callerId}</p>
                <p className="mt-1 text-xl font-semibold leading-tight sm:text-2xl">{s.claims}</p>
                <p className="mt-1 text-sm text-fg-2">Request: <span className="text-fg">{s.category}</span></p>
              </div>
              {s.exposure > 0 && <div className="shrink-0 text-right"><p className="text-xs uppercase tracking-wider text-fg-2">Exposure</p><p className="text-xl font-bold text-danger">{usd(s.exposure)}</p></div>}
            </div>

            <Wave active={phase === "live"} flagged={resultIn && flagged} />

            <div className="-mt-2 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-fg-2">
              <span className="inline-flex items-center gap-1.5">
                {audioMode === "clip" ? <><span className="size-1.5 animate-pulse rounded-full bg-ok" /> Caller audio · ElevenLabs voice</>
                  : audioMode === "browser" ? <><span className="size-1.5 animate-pulse rounded-full bg-warn" /> Caller audio · browser voice (ElevenLabs clip not found: <code className="font-mono">media/calls/{s.key}.mp3</code>)</>
                  : audioMode === "none" ? "This browser can't play the caller audio"
                  : "Turn your volume up · caller audio plays when the call starts"}
              </span>
              <button type="button" onClick={() => setMuted((m) => !m)} aria-pressed={muted}
                className="inline-flex items-center gap-1.5 rounded-full border border-deep/15 px-3 py-1.5 uppercase tracking-wider hover:bg-deep/5">
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />} {muted ? "Sound off" : "Sound on"}
              </button>
            </div>

            <ul className="min-h-[120px] space-y-2" aria-live="polite">
              {linesShown === 0 && <li className="text-[15px] text-fg-2">{phase === "ringing" ? "Ringing…" : "Press “Start call” to take this call."}</li>}
              <AnimatePresence initial={false}>
                {s.lines.slice(0, linesShown).map((l, i) => (
                  <motion.li key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`text-[15px] leading-relaxed ${i === linesShown - 1 ? "text-fg" : "text-fg-2"}`}>“{l}”</motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <div className="mt-5 flex gap-3">
              {phase === "live" ? (
                <button type="button" onClick={end} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-danger text-sm font-medium uppercase tracking-widest text-[#fff] hover:brightness-110">
                  <PhoneOff size={16} /> End call
                </button>
              ) : (
                <button type="button" onClick={start} disabled={phase === "ringing"} className="pill-grad inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-medium uppercase tracking-widest disabled:opacity-60">
                  <Phone size={16} /> {phase === "ended" ? "Start again" : "Start call"}
                </button>
              )}
            </div>
          </div>

          {/* detection + action */}
          <div className="flex flex-col gap-4">
            <motion.div layout className={`rounded-[28px] border-2 p-5 transition-colors duration-300 sm:p-6 ${sig.cls}`} role="status">
              <p className="text-xs uppercase tracking-widest opacity-80">NeuroCall voice signal</p>
              <div className="mt-2 flex items-center gap-3">
                <SigIcon size={26} className={sig.spin ? "animate-spin" : ""} />
                <div>
                  <p className="text-lg font-semibold leading-tight">{sig.head}</p>
                  <p className="text-sm opacity-80">{sig.sub}</p>
                </div>
              </div>
              {resultIn && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 rounded-2xl bg-[rgb(255_255_255/0.6)] p-3 text-[14px] leading-snug text-fg">
                  <b>Agent alert:</b> {s.alert}
                </motion.p>
              )}
            </motion.div>

            <div className="glass flex flex-1 flex-col rounded-[28px] p-5 sm:p-6">
              <p className="text-xs uppercase tracking-widest text-fg-2">Agent action</p>
              <div className="mt-3 grid gap-2">
                {ACTIONS.filter((a) => !a.onlyIfSynthetic || (resultIn && flagged)).map((a) => {
                  const chosen = picked === a.key;
                  const rec = resultIn && !picked && s.recommended[0] === a.key;
                  const tone = s.outcomes[a.key]?.tone;
                  return (
                    <button key={a.key} type="button" onClick={() => choose(a.key)} disabled={!resultIn || (!!picked && !chosen) || !s.outcomes[a.key]}
                      className={`flex min-h-12 items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 text-left text-[15px] font-medium transition-[background-color,border-color,opacity] active:scale-[.99] disabled:cursor-not-allowed
                        ${chosen && tone ? toneCls[tone] : rec ? "border-cyan bg-cyan/5" : "border-white/10 hover:border-white/30"} ${(picked && !chosen) || !resultIn ? "opacity-40" : ""}`}>
                      <span className="flex items-center gap-2.5"><a.icon size={17} className="text-cyan" /> {a.label}</span>
                      {rec && <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">Suggested</span>}
                      {chosen && tone && (tone === "bad" ? <XCircle size={18} className="text-danger" /> : tone === "good" ? <CheckCircle2 size={18} className="text-ok" /> : <Info size={18} className="text-cyan" />)}
                    </button>
                  );
                })}
              </div>

              {outcome && (
                <div className="mt-4">
                  <p className="text-xs uppercase tracking-widest text-fg-2">Independent verification</p>
                  <ol className="mt-2 space-y-1.5">
                    {outcome.steps.map((st, i) => (
                      <li key={st} className={`flex items-center gap-2 text-[14px] transition-opacity ${i < stepN ? "opacity-100" : "opacity-30"}`}>
                        {i < stepN ? <CheckCircle2 size={15} className={outcome.tone === "bad" && i === outcome.steps.length - 1 ? "text-danger" : "text-ok"} /> : i === stepN ? <Loader2 size={15} className="animate-spin text-cyan" /> : <span className="size-[15px] rounded-full border border-white/20" />}
                        {st}
                      </li>
                    ))}
                  </ol>
                  <AnimatePresence>
                    {stepN >= outcome.steps.length && (
                      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-2xl border-2 p-4 ${toneCls[outcome.tone]}`}>
                        <p className={`text-xs font-semibold uppercase tracking-widest ${outcome.tone === "bad" ? "text-danger" : outcome.tone === "good" ? "text-ok" : "text-cyan"}`}>{outcome.label}</p>
                        <p className="mt-1 text-[15px] leading-relaxed">{outcome.text}</p>
                        {s.exposure > 0 && (
                          <p className={`mt-2 font-semibold ${outcome.avoided ? "text-ok" : "text-danger"}`}>
                            {outcome.avoided ? `Potential loss avoided: ${usd(outcome.avoided)}` : `Exposure realised: ${usd(s.exposure)}`}
                          </p>
                        )}
                        {loggedId && <p className="mt-2 text-xs text-fg-2">Logged as {loggedId} in this session</p>}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
              {!outcome && phase === "ended" && loggedId && <p className="mt-4 text-sm text-fg-2">Call ended before a decision. Logged as {loggedId}.</p>}
              <p className="mt-auto pt-4 text-xs text-fg-2">NeuroCall detects synthetic speech. It does not verify identity or decide if a request is fraud.</p>
            </div>
          </div>
        </div>
        {mineCount > 0 && <p className="mt-4 text-sm text-fg-2">{mineCount} simulated call{mineCount > 1 ? "s" : ""} logged this session.</p>}
      </div>
    </section>
  );
}

/** Animated waveform. Calm violet bars; turns red and jagged once a synthetic flag appears. */
function Wave({ active, flagged }: { active: boolean; flagged: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const st = useRef({ active, flagged, amp: 0.12 });
  st.current.active = active; st.current.flagged = flagged;
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, k = 0;
    const draw = () => {
      const dpr = Math.min(devicePixelRatio, 2), w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const s = st.current;
      s.amp += ((s.active ? 1 : 0.12) - s.amp) * 0.06;
      k += reduce ? 0 : 0.05;
      const n = Math.floor(w / 6);
      for (let i = 0; i < n; i++) {
        const env = Math.sin((i / n) * Math.PI);
        const smooth = (Math.sin(i * 0.22 + k * 2) * 0.5 + Math.sin(i * 0.07 - k) * 0.5) * 0.5 + 0.5;
        const steppy = Math.round((Math.sin(i * 0.9 + k * 5) * 0.5 + 0.5) * 4) / 4;
        const v = (s.flagged ? steppy : smooth) * env * s.amp;
        const bh = Math.max(3, v * h * 0.9);
        ctx.fillStyle = s.flagged ? `rgba(214,31,75,${0.45 + v * 0.55})` : `rgba(136,20,214,${0.35 + v * 0.65})`;
        ctx.beginPath(); ctx.roundRect(i * 6, (h - bh) / 2, 3.5, bh, 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="my-5 h-20 w-full" aria-hidden />;
}

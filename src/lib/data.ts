// ============================================================
// Shared copy and verified numbers for the BPO site.
// Real numbers carry a source; simulated data lives in lib/ops.tsx.
// ============================================================

// "/#x" = section on the home page, "/x" = its own page
export const NAV = [
  { label: "Live demo", href: "/#simulator" },
  { label: "Real data", href: "/#data" },
  { label: "ROI", href: "/#roi" },
  { label: "Proof", href: "/proof" },
] as const;

// ---------- How it works ----------
export const STEPS = [
  { n: "01", title: "Connect", text: "NeuroCall receives a copy of the call audio from your existing telephony or contact-centre platform. Callers notice nothing." },
  { n: "02", title: "Detect", text: "It looks for indicators of AI-generated speech while the call is live. That is its whole job: a voice signal." },
  { n: "03", title: "Alert", text: "The agent sees “synthetic speech detected” or “no synthetic signal” in their console, with a suggested next step." },
  { n: "04", title: "Decide", text: "Your existing procedures decide: continue, pause and verify independently, or route an authorised AI assistant to an approved workflow." },
] as const;

export const DOES = [
  "Flags indicators of AI-generated speech on authorised live calls",
  "Gives agents a clear signal in real time",
  "Leaves a record of the signal for your audit trail",
];
export const DOES_NOT = [
  "Verify a person's identity",
  "Detect a real human pretending to be someone else",
  "Decide whether a request or transaction is fraud",
  "Block calls or prevent every scam on its own",
];

export const LINKS = {
  neuralDefend: "https://neuraldefend.com/platform/neurocall",
  podonos: "https://www.podonos.com/blog/audio-deepfake-detection-benchmark-neural-defend-leads",
};

// ---------- Podonos audio-deepfake benchmark (4,524 English clips) ----------
// Source: podonos.com blog. acc = accuracy %, fpr = real voices wrongly flagged %, fnr = fakes missed %.
export const BENCH = [
  { name: "Neural Defend", acc: 99.93, fpr: 0.1, fnr: 0.0, us: true },
  { name: "deetech.ai", acc: 99.56, fpr: 0.4, fnr: 0.4 },
  { name: "Resemble AI", acc: 99.47, fpr: 0.7, fnr: 0.4 },
  { name: "Hiya*", acc: 99.14, fpr: 0.5, fnr: 1.2 },
  { name: "Pindrop", acc: 95.05, fpr: 6.2, fnr: 3.7 },
  { name: "Hive", acc: 83.53, fpr: 2.4, fnr: 30.5 },
  { name: "Reality Defender*", acc: 71.27, fpr: 53.7, fnr: 3.6 },
] as const;

export const BENCH_FACTS = [
  { big: "3", small: "mistakes in 4,524 clips, for each of Neural Defend's two models" },
  { big: "89–118 ms", small: "latency per check (self-reported by Neural Defend)" },
  { big: "28", small: "systems tested: 18 commercial, the rest open-source" },
];

// From neuraldefend.com/platform/neurocall
export const DEPLOY = ["Managed cloud", "Private cloud / VPC", "Secure container", "On-premises", "Air-gapped"];
export const SDKS = ["REST API", "Python", "TypeScript / Node.js", "Go", "Java", "Android", "iOS", "Flutter"];

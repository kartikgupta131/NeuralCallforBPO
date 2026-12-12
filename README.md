# NeuroCall for BPO: real-time synthetic voice intelligence

A go-to-market concept for Neural Defend's NeuroCall, aimed at US financial-services BPOs and contact centres. Built by a student team at The Next Bet (Neural Defend track). Not an official Neural Defend website.

**Detect the artificial. Protect the decision.**

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## What's on the site
- **Hero**: "Real call. Fake voice. Real consequences." next to an AI-generated portrait of a fictional person. It slowly dissolves into violet "synthetic" pixels. To keep it permanently, save the portrait as `public/media/portrait.png`; until you do, the hosted copy is used (link valid until 14 Dec 2026).
- **Live call simulator** (`#simulator`) plays an ElevenLabs voice clip for each caller from `public/media/calls/` (genuine.mp3, synthetic.mp3, assistant.mp3, impostor.mp3). It still works without them and says when a clip is missing. It has four scripted scenarios: a genuine human, a synthetic impersonation, a legitimate AI assistant, and a human impersonation (the honest limit: no synthetic signal, so existing authentication still applies).
- **Real data** (`#data`): deepfake video and voice-cloning figures only (Surfshark, Pindrop, McAfee, FBI, the Arup case), each linked to its source.
- **Loss calculator** (`#roi`): "What does one fake call cost your business?"
- **Who it's for**, **Why now** (sourced figures), **How it works** (with what NeuroCall does and does not do), and **Proof** (`/proof`, the Podonos benchmark).

## Honesty notes
- The simulator is deterministic. No audio is analysed and no NeuroCall API is connected. Every result is labelled as simulated.
- NeuroCall detects indicators of AI-generated speech. It does not verify identity, detect human impersonation, or decide whether a transaction is fraud.
- An AI voice is not automatically fraud: the authorised-assistant scenario shows this.
- All callers, call IDs and amounts are made up.
# NeuralCallforBPO

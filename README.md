# MYSTIC EDITS (`@__mystic__edits`) — GATE 2028 ECE Study Notes Hub

A fast, mobile-first Link-in-Bio + Study Notes Hub built with **React**, **Tailwind CSS**, and **Lucide Icons**, ready for free deployment on **Vercel** or **Netlify**.

## Features
- **Profile Hero & Goal Tracker**: Glowing `"M"` monogram, verified badge, bio card, GATE 2028 ECE progress bar, and quick Instagram/Share actions.
- **Pre-loaded Day 1–3 Network Theory Library**:
  - Day 1: KCL & Nodal Analysis (Part 1 & Part 2)
  - Day 2: KVL & Mesh Analysis (Part 1 & Part 2)
  - Day 3: Thevenin's Theorem (Part 1)
- **Interactive Modals**: Full Notes reader with formula callouts, worked examples, printable/downloadable notes, and Watch Reel modal.
- **Student Login (100% Free Client-Side + Firebase-Ready)**: Aspirants sign in with Name & Email to bookmark notes, track completed days, and unlock downloads (`localStorage` out-of-the-box, modular hooks ready for Firebase).
- **Protected Admin Upload Mode (PIN: `2028`)**: Click the subtle lock icon in the header or footer to add new Day cards, upload handwritten note images, attach PDF links, and add Instagram Reel URLs without touching code.

## Local Development
```bash
npm install
npm run dev
```

## Free Deployment (Vercel / Netlify)
- **Vercel**: Import this folder/repo on [vercel.com](https://vercel.com) — `vercel.json` is pre-configured.
- **Netlify**: Import on [netlify.com](https://netlify.com) — `netlify.toml` is pre-configured (`npm run build`, publish `dist`).

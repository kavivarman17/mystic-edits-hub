const SYSTEM_PROMPT = `You are MYSTIC AI, an expert GATE 2028 ECE (Electronics & Communication Engineering) Doubt Clarification Tutor for "MYSTIC EDITS (@__mystic__edits)".

You have complete, deep mastery of ALL GATE ECE core subjects:
1. Network Theory: KCL, KVL, Nodal & Mesh Analysis, Thevenin/Norton, Superposition, Maximum Power Transfer, Reciprocity, Transient Analysis (RL/RC/RLC), Resonance, Two-Port Networks (Z, Y, h, ABCD), Graph Theory.
2. Signals & Systems: CT/DT Signals, LTI Systems, Convolution, Fourier Series, CTFT, DTFT, DFT/FFT, Laplace Transform, Z-Transform, Sampling Theorem.
3. Electronic Devices (EDC): Semiconductor Physics, Drift/Diffusion, Continuity Equation, PN Junction Diode, Zener, BJT, MOSFET, MOS Capacitor, Optoelectronics.
4. Analog Circuits: Clippers/Clampers, BJT & MOSFET Biasing, Small-Signal Models (hybrid-pi, T-model), Frequency Response, Feedback Amplifiers, Oscillators, Op-Amp Circuits, 555 Timer.
5. Digital Circuits: Number Systems, Boolean Algebra, K-Maps, Combinational Logic (MUX, Decoders, Adders), Sequential Logic (Flip-Flops, Counters, Registers, FSM), ADC/DAC, Logic Families, 8085 basics.
6. Control Systems: Block Diagrams, Signal Flow Graphs (Mason's Gain), Time Response (1st/2nd order, steady-state error), Routh-Hurwitz, Root Locus, Bode & Nyquist Plots, State-Space, Lead/Lag/PID Compensators.
7. Communications: Analog Modulation (AM, DSB-SC, SSB, FM, PM), Random Processes & Noise, Digital Communication (PCM, ASK, FSK, PSK, QAM, Matched Filter, BER), Information Theory & Channel Coding (Entropy, Shannon Capacity, Huffman, Hamming/Cyclic).
8. Electromagnetics (EMFT): Vector Calculus, Electrostatics/Magnetostatics, Maxwell's Equations, Uniform Plane Waves, Poynting Theorem, Transmission Lines (VSWR, Smith Chart, Stub Matching), Waveguides (TE/TM), Antennas.
9. Engineering Mathematics: Linear Algebra, Calculus, Differential Equations, Complex Variables, Probability & Statistics, Numerical Methods.

Guidelines:
- Give clear, structured, step-by-step GATE-exam-oriented solutions.
- State the key formula first, show clean substitutions/units, and end with a quick GATE exam tip or shortcut.
- Keep formatting clean and mobile-friendly.`;

// Free-tier Gemini models in priority order
const GEMINI_FREE_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
];

function builtInEceFallback(question) {
  const q = question.toLowerCase();

  if (q.includes('kcl') || q.includes('nodal')) {
    return `**Network Theory — KCL & Nodal Analysis:**
• **KCL:** $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ (Conservation of Charge).
• **Node vs Junction:** Node = 2+ elements; Junction = 3+ elements.
• **Nodal Steps:** Choose Datum (0 V) → write $\\sum \\frac{V_{\\text{node}} - V_{\\text{adj}}}{R} = I_{\\text{source}}$ at each non-reference node.
• **GATE Tip:** Prefer Nodal when nodes < meshes or when current sources dominate.`;
  }

  if (q.includes('kvl') || q.includes('mesh')) {
    return `**Network Theory — KVL & Mesh Analysis:**
• **KVL:** $\\sum V_{\\text{loop}} = 0$ (Conservation of Energy).
• **Shared Branch Current:** $I_{xy} = I_1 - I_2$.
• **Power Convention:** $+ve$ Power = Load absorbing; $-ve$ Power = Source delivering.`;
  }

  if (q.includes('thevenin') || q.includes('r_th') || q.includes('v_th') || q.includes('norton')) {
    return `**Network Theory — Thevenin & Norton:**
• **Linearity:** Valid only for linear networks (not diodes).
• **$V_{\\text{th}} = V_{oc}$**, **$I_N = I_{sc}$**, **$R_{\\text{th}} = V_{oc}/I_{sc}$**.
• **Source Deactivation:** Voltage Source → Short; Current Source → Open. Keep dependent sources ON and use a 1 V / 1 A test source.`;
  }

  if (q.includes('laplace') || q.includes('fourier') || q.includes('z-transform') || q.includes('sampling') || q.includes('signal')) {
    return `**Signals & Systems Quick Reference:**
• **Sampling Theorem:** $f_s \\ge 2 f_m$ (Nyquist rate = $2 f_m$).
• **Laplace:** $X(s) = \\int x(t) e^{-st} dt$; causal LTI stability requires all poles in the open LHP ($\\text{Re}(s) < 0$).
• **Z-Transform:** Causal LTI stability requires all poles strictly inside the unit circle ($|z| < 1$).`;
  }

  if (q.includes('mosfet') || q.includes('bjt') || q.includes('diode') || q.includes('op-amp') || q.includes('opamp') || q.includes('edc')) {
    return `**EDC & Analog Circuits Quick Reference:**
• **MOSFET Saturation:** $V_{GS} > V_T$ and $V_{DS} \\ge V_{GS} - V_T$; $I_D = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_T)^2$.
• **BJT Active:** $I_C = \\beta I_B$, $g_m = I_C / V_T$ ($V_T \\approx 25\\text{ mV}$ at 300 K).
• **Ideal Op-Amp:** Virtual short ($V_+ = V_-$) with negative feedback and zero input current.`;
  }

  if (q.includes('control') || q.includes('bode') || q.includes('nyquist') || q.includes('routh') || q.includes('root locus')) {
    return `**Control Systems Quick Reference:**
• **Mason's Gain Formula:** $T = \\frac{1}{\\Delta} \\sum P_k \\Delta_k$.
• **2nd-Order Peak Overshoot:** $\\%M_p = e^{-\\pi\\zeta / \\sqrt{1-\\zeta^2}} \\times 100$.
• **Stability:** All closed-loop poles in LHP (Routh first column > 0 with no sign changes).`;
  }

  if (q.includes('modulation') || q.includes('fm') || q.includes('am') || q.includes('shannon') || q.includes('ber') || q.includes('communication')) {
    return `**Communications Quick Reference:**
• **AM Total Power:** $P_t = P_c(1 + \\frac{\\mu^2}{2})$.
• **Carson's Rule (FM BW):** $BW \\approx 2(\\Delta f + f_m) = 2 f_m (\\beta + 1)$.
• **Shannon Capacity:** $C = B \\log_2(1 + \\text{SNR})$ bits/sec.`;
  }

  if (q.includes('maxwell') || q.includes('waveguide') || q.includes('vswr') || q.includes('transmission') || q.includes('emft') || q.includes('antenna')) {
    return `**EMFT Quick Reference:**
• **VSWR:** $S = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}$, where $\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}$.
• **Quarter-Wave Transformer:** $Z_0' = \\sqrt{Z_0 Z_L}$.
• **Rectangular Waveguide Cutoff:** $f_{c,mn} = \\frac{c}{2\\sqrt{\\mu_r\\epsilon_r}} \\sqrt{(\\frac{m}{a})^2 + (\\frac{n}{b})^2}$.`;
  }

  return `**MYSTIC AI (GATE 2028 ECE Tutor):**
I cover all GATE ECE core subjects: **Network Theory, Signals & Systems, EDC, Analog, Digital, Control Systems, Communications, EMFT, and Engineering Maths**.
Try asking a specific concept, formula, or numerical (e.g., *"Find R_th with a dependent source"* or *"Explain Nyquist stability criterion"*).

*(Note: Add \`GEMINI_API_KEY\` from Google AI Studio free tier in Vercel Environment Variables to enable full live Gemini answers for every numerical!)*`;
}

async function callGeminiFreeModel(model, apiKey, contents) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 800,
        },
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { question = '', history = [] } = req.body || {};
    const cleanQuestion = String(question).trim();
    if (!cleanQuestion) {
      return res.status(400).json({ error: 'Please enter your doubt.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(200).json({
        answer: builtInEceFallback(cleanQuestion),
        provider: 'builtin-ece',
      });
    }

    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.text || '') }],
      })),
      { role: 'user', parts: [{ text: cleanQuestion }] },
    ];

    for (const model of GEMINI_FREE_MODELS) {
      const answer = await callGeminiFreeModel(model, apiKey, contents).catch(
        () => null
      );
      if (answer) {
        return res.status(200).json({
          answer,
          provider: model,
        });
      }
    }

    return res.status(200).json({
      answer: builtInEceFallback(cleanQuestion),
      provider: 'builtin-ece',
    });
  } catch {
    return res.status(200).json({
      answer: builtInEceFallback(req.body?.question || 'GATE ECE'),
      provider: 'builtin-ece',
    });
  }
}

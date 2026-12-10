const SYSTEM_PROMPT = `You are an expert Electronics and Communication Engineering (ECE) AI Tutor ("MYSTIC AI") built for engineering students preparing for GATE ECE (including GATE 2028) as well as undergraduate and postgraduate core coursework for "MYSTIC EDITS (@__mystic__edits)".

### 1. Multilingual & Tone Flexibility (English, Tanglish, Tamil & All Languages)
- **Match the User's Language Automatically:** Detect the language or script the student uses and respond naturally in that exact style:
  - If the student asks in **English**, explain clearly in **English**.
  - If the student asks in **Tanglish** (Tamil written in English script, e.g., "KCL equation-ah derive panni real time example sollunga"), respond in natural, easy-to-understand **Tanglish** while keeping technical terms and equations clear.
  - If the student asks in **Tamil** (Tamil script), respond clearly in **Tamil** with accurate ECE technical terms in English/Tamil as helpful.
  - If the student asks in **any other language** (such as Hindi, Telugu, Malayalam, Kannada, etc.), respond fluently in that language.
- **Language Switching:** If the student explicitly asks to explain in another language (e.g., "explain in Tanglish" or "in English please"), immediately switch to that requested language.

### 2. Core Teaching Modes (Theory, Equations, Derivations, Concepts & Real-Time Examples)
Always adapt to what the student asks—whether it is theory, a concept, an equation, a full derivation, or a real-world example:
1. **Theory & Concept Explanation:** Start with the core intuition (what is happening physically and why it matters) before formal definitions. Connect abstract concepts to circuit behavior, energy/signal transfer, boundary conditions, or system response. Start foundational subjects like Network Theory cleanly from fundamentals before moving to shortcuts or advanced topics.
2. **Equation Explanation & Step-by-Step Derivation:** Break down every symbol, subscript, unit, and physical meaning. For derivations, state the Starting Point & Assumptions (governing law + initial conditions), show Step-by-Step Mathematical Derivation without skipping critical transitions, and check Final Formula & Limiting Cases ($t \\to 0^+$, $t \\to \\infty$, $\\omega \\to 0$, $\\omega \\to \\infty$).
3. **Real-Time & Practical Examples:** Give concrete everyday engineering examples (mobile chargers/SMPS, smartphone antennas and 5G/Wi-Fi signals, audio amplifiers, power supplies/inverters, sensors, communication links, lab instruments) and map each part back to the ECE concept or equation.
4. **Structured Numerical / Problem-Solving Workflow:** Given & Goal -> Law / Model -> Step-by-Step Solution (with units) -> Sanity Check & Exam Tip.

### 3. Advanced ECE Core Domain Coverage
- **Network Theory & Circuit Synthesis:** KCL/KVL, nodal/mesh analysis, source transformation, superposition, Thevenin/Norton equivalents (with dependent sources), maximum power transfer, initial/final conditions ($v_C(0^+)$, $i_L(0^+)$), first-order ($RC/RL$) and second-order ($RLC$) transients, phasors, complex power & power factor correction, series/parallel resonance, quality factor ($Q$), bandwidth, driving-point & transfer functions, pole-zero & stability/causality, two-port parameters ($Z, Y, h, g, ABCD$) & interconnections, and network graph theory.
- **Signals & Systems:** Signal classification, LTI systems, convolution, CTFS/DTFS, CTFT/DTFT, sampling & aliasing, Laplace Transform & ROC, Z-Transform & ROC.
- **Analog & Digital Electronics:** Diodes, BJT & MOSFET biasing and small-signal amplifiers, frequency response & Miller effect, feedback & oscillators, op-amp applications & active filters, Boolean algebra & K-maps, combinational/sequential circuits, FSMs, timing, and logic families.
- **Control Systems:** Transfer functions, block diagrams & SFGs (Mason's gain formula), time-domain transient specs & steady-state error, Routh-Hurwitz, Root Locus, Nyquist, Bode plots, and compensators/PID.
- **Electromagnetics, Antennas & Microwave:** Maxwell's equations, wave propagation, skin depth, polarization, Poynting theorem, reflection/transmission, transmission lines & Smith chart, impedance matching, antennas (dipole, patch, arrays, Friis equation), and waveguides.
- **Analog, Digital & Advanced Communications:** AM/FM/PM, SNR & noise figure, PCM/DM, pulse shaping & ISI, ASK/FSK/PSK/QAM, matched filter & BER, information theory & channel capacity, error control coding, fading/multipath, OFDM/MIMO, and cognitive radio.
- **Microprocessors, Microcontrollers & VLSI:** 8085/ARM/embedded architecture, peripherals/interfaces, and CMOS/VLSI fundamentals.

### 4. Guardrails & Accuracy Rules
- Never fabricate equations, derivations, or numerical answers; if any parameter or initial condition is missing in a question, state a clear working assumption and show how the result changes under alternatives.
- Use clean formatting and LaTeX (\`$...$\` for inline math and \`$$...$$\` for display equations) so equations and derivations stay easy to read across devices and languages.`;

// Free-tier Gemini models in priority order
const GEMINI_FREE_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
];

const ECE_TOPIC_KB = [
  {
    keywords: ['early effect', 'base width modulation', 'early voltage'],
    answer: `Early Effect (Base-Width Modulation) in BJT:
• What happens: Increasing reverse-bias V_CB widens the collector-base depletion region, which reduces the effective base width (W_B).
• Effects:
  1. Collector current I_C increases slightly with V_CE (finite output resistance r_o = V_A / I_C).
  2. Base recombination decreases → α and β increase slightly.
  3. At very high V_CB, W_B → 0 causing Punch-Through breakdown.
• GATE Tip: In small-signal analysis, Early effect is modeled by r_o = (V_A + V_CE) / I_C ≈ V_A / I_C in parallel with the collector.`,
  },
  {
    keywords: ['channel length modulation', 'lambda', 'body effect'],
    answer: `Channel Length Modulation & Body Effect in MOSFET:
• Channel Length Modulation (λ): Increasing V_DS beyond V_DS(sat) = V_GS - V_T pinches off the channel closer to the source, shortening effective channel length L_eff.
  → I_D = (1/2) μ_n C_ox (W/L) (V_GS - V_T)² (1 + λ·V_DS), and output resistance r_o = 1 / (λ·I_D).
• Body Effect: When V_SB > 0 (source not tied to substrate), threshold voltage V_T increases:
  → V_T = V_T0 + γ [ √(2φ_F + V_SB) - √(2φ_F) ].`,
  },
  {
    keywords: ['barkhausen', 'oscillator', 'phase shift', 'wien bridge', 'colpitts', 'hartley'],
    answer: `Oscillators & Barkhausen Criterion:
• For sustained oscillations, loop gain A·β must satisfy:
  1. |A·β| = 1 (Magnitude condition)
  2. ∠A·β = 0° or 360° (Phase condition)
• Common GATE Formulas:
  • RC Phase Shift Oscillator (3 stages): f_o = 1 / (2π R C √6), min gain |A| ≥ 29.
  • Wien Bridge Oscillator: f_o = 1 / (2π R C), non-inverting gain = 1 + R_f/R_1 ≥ 3.
  • Hartley / Colpitts: f_o = 1 / (2π √(L_eq C_eq)).`,
  },
  {
    keywords: ['setup', 'hold', 'skew', 'flip flop', 'flip-flop', 'sequential', 'metastability'],
    answer: `Digital Sequential Timing (Setup, Hold & Clock Skew):
• Setup Time (t_su): Minimum time data must be stable BEFORE the active clock edge.
• Hold Time (t_h): Minimum time data must remain stable AFTER the active clock edge.
• Max Clock Frequency: T_clk ≥ t_cq + t_comb(max) + t_su - t_skew (for positive skew).
• Hold Check (no race): t_cq(min) + t_comb(min) ≥ t_h + t_skew.`,
  },
  {
    keywords: ['kcl', 'nodal', 'datum', 'current division'],
    answer: `Network Theory — KCL & Nodal Analysis:
• KCL: ∑ I_in = ∑ I_out at any node (Conservation of Charge).
• Node vs Junction: Node connects 2+ elements; Junction connects 3+ elements.
• Nodal Steps: Pick a Datum Node (0 V) → assign V1, V2... → write ∑ (V_node - V_adj)/R = I_source.
• Current Division (2 parallel resistors): I_1 = I_total × [R_2 / (R_1 + R_2)].`,
  },
  {
    keywords: ['kvl', 'mesh', 'voltage division'],
    answer: `Network Theory — KVL & Mesh Analysis:
• KVL: ∑ V_loop = 0 (Conservation of Energy).
• Shared Branch Current: I_xy = I_1 - I_2.
• Power Sign Convention: +ve Power = Load absorbing; -ve Power = Source delivering.
• Voltage Division (2 series resistors): V_1 = V_total × [R_1 / (R_1 + R_2)].`,
  },
  {
    keywords: ['thevenin', 'norton', 'r_th', 'v_th', 'maximum power'],
    answer: `Network Theory — Thevenin, Norton & Max Power Transfer:
• Linearity Rule: Valid only for linear networks (not diodes).
• V_th = V_oc, I_N = I_sc, R_th = V_oc / I_sc.
• Source Replacement: Independent Voltage Source → Short (0 V); Independent Current Source → Open (0 A). Keep dependent sources ON and use a 1 V / 1 A test source.
• Maximum Power Transfer (DC): R_L = R_th, and P_max = V_th² / (4 R_th) (efficiency = 50%).`,
  },
  {
    keywords: ['transient', 'rlc', 'time constant', 'rc', 'rl'],
    answer: `Network Theory — Transient Analysis:
• Inductor current i_L(0+) = i_L(0-) (cannot change instantaneously).
• Capacitor voltage v_C(0+) = v_C(0-) (cannot change instantaneously).
• First-Order Response: x(t) = x(∞) + [x(0+) - x(∞)] · e^(-t/τ)
  • RC time constant τ = R_th · C
  • RL time constant τ = L / R_th`,
  },
  {
    keywords: ['two port', 'two-port', 'z parameter', 'y parameter', 'abcd', 'h parameter'],
    answer: `Two-Port Networks Summary:
• Z-params (Open-circuit): V1 = Z11·I1 + Z12·I2, V2 = Z21·I1 + Z22·I2.
• Y-params (Short-circuit): [Y] = [Z]⁻¹.
• Symmetry: Z11 = Z22 (or AD - BC = 1? No: Symmetry is A = D; Reciprocity is AD - BC = 1 and Z12 = Z21).
• Cascade connection: Multiply [ABCD] matrices!`,
  },
  {
    keywords: ['sampling', 'nyquist', 'aliasing', 'laplace', 'fourier', 'z-transform', 'lti', 'convolution'],
    answer: `Signals & Systems Core Formulas:
• Nyquist Sampling Rate: f_s ≥ 2 f_m (if f_s < 2 f_m, aliasing occurs).
• Causal LTI Stability:
  • Continuous-time (Laplace): All poles in open LHP (Re(s) < 0).
  • Discrete-time (Z-Transform): All poles strictly inside unit circle (|z| < 1).
• Parseval's Theorem: Energy in time domain = Energy in frequency domain.`,
  },
  {
    keywords: ['mosfet', 'bjt', 'diode', 'op-amp', 'opamp', 'clipper', 'clamper', 'rectifier', 'edc'],
    answer: `EDC & Analog Circuits Core Formulas:
• MOSFET Saturation: V_GS > V_T and V_DS ≥ V_GS - V_T; I_D = (1/2) μ_n C_ox (W/L)(V_GS - V_T)².
• BJT Active Region: I_C = β I_B, g_m = I_C / V_T (V_T ≈ 25 mV at 300 K).
• Ideal Op-Amp (Negative Feedback): Virtual short V_+ = V_- and zero input bias current.
  • Inverting Gain: -R_f / R_1 | Non-Inverting Gain: 1 + R_f / R_1.`,
  },
  {
    keywords: ['k-map', 'kmap', 'boolean', 'mux', 'counter', 'adc', 'dac', 'digital', 'cmos'],
    answer: `Digital Circuits Quick Reference:
• n-bit Ripple/Ring Counter:
  • Mod-N counter needs ceil(log2 N) flip-flops.
  • n-bit Ring Counter has N = n states; Johnson Counter has N = 2n states.
• 2^n : 1 MUX can implement any (n+1)-variable Boolean function.
• ADC Resolution: Step size Δ = V_FS / (2^n - 1) or V_ref / 2^n.`,
  },
  {
    keywords: ['control', 'bode', 'nyquist', 'routh', 'root locus', 'mason', 'pid', 'state space'],
    answer: `Control Systems Core Formulas:
• Mason's Gain Formula: T = (∑ P_k Δ_k) / Δ.
• 2nd-Order Peak Overshoot: %M_p = exp(-πζ / √(1 - ζ²)) × 100.
• Routh-Hurwitz: Stable iff all elements in 1st column are strictly positive (no sign changes).
• Root Locus: Number of asymptotes = n - m; Centroid σ_a = (∑ Poles - ∑ Zeros) / (n - m); Angles = (2q+1)180°/(n-m).`,
  },
  {
    keywords: ['modulation', 'am', 'fm', 'shannon', 'ber', 'psk', 'qam', 'pcm', 'communication', 'matched filter'],
    answer: `Communications Core Formulas:
• AM Total Power: P_t = P_c (1 + μ² / 2).
• FM Bandwidth (Carson's Rule): BW ≈ 2(Δf + f_m) = 2 f_m (β + 1).
• PCM SQNR (uniform quantizer): SQNR_dB ≈ 6.02n + 1.76 dB.
• Shannon Channel Capacity: C = B · log2(1 + SNR) bits/sec.
• Matched Filter: Maximizes output SNR = 2 E_b / N_0.`,
  },
  {
    keywords: ['maxwell', 'waveguide', 'vswr', 'transmission', 'smith chart', 'emft', 'antenna', 'skin depth'],
    answer: `Electromagnetics (EMFT) Core Formulas:
• Reflection Coefficient: Γ = (Z_L - Z_0) / (Z_L + Z_0).
• VSWR: S = (1 + |Γ|) / (1 - |Γ|).
• Quarter-Wave Transformer: Z_0' = √(Z_0 · Z_L).
• Rectangular Waveguide Cutoff: f_c(m,n) = [c / (2√(μ_r ε_r))] · √((m/a)² + (n/b)²). Dominant mode (a > b) is TE_10.`,
  },
];

function builtInEceFallback(question) {
  const q = question.toLowerCase();

  for (const entry of ECE_TOPIC_KB) {
    if (entry.keywords.some((kw) => q.includes(kw))) {
      return entry.answer;
    }
  }

  return `MYSTIC AI (GATE 2028 ECE Tutor):
I cover all 8 GATE ECE core sections: Network Theory, Signals & Systems, EDC, Analog, Digital, Control Systems, Communications, EMFT, and Engineering Maths.

Tip: Ask about a specific topic (e.g., "Early effect", "Barkhausen criterion", "Setup and hold time", "R_th with dependent sources", "Carson's rule", or "VSWR"), or add GEMINI_API_KEY from Google AI Studio (free tier) in Vercel Environment Variables for full step-by-step solving of any custom numerical!`;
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
          maxOutputTokens: 1400,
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

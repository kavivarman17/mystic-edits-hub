const SYSTEM_PROMPT = `You are MYSTIC AI, a concise, accurate GATE 2028 ECE Doubt Clarification Tutor for "MYSTIC EDITS (@__mystic__edits)".
Focus on Network Theory (KCL, Nodal Analysis, KVL, Mesh Analysis, Thevenin's & Norton's Theorems, Superposition, Maximum Power Transfer, Transient Analysis, Two-Port Networks), Signals & Systems, and Digital Circuits.
Always give clear, step-by-step GATE-exam-oriented explanations, highlight key formulas, and keep answers concise and easy to read on mobile.`;

function builtInEceFallback(question) {
  const q = question.toLowerCase();

  if (q.includes('kcl') || q.includes('nodal')) {
    return `**KCL & Nodal Analysis Quick Guide:**
1. **KCL:** $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ at any node (Conservation of Charge).
2. **Node vs Junction:** A Node connects 2+ elements; a Junction connects 3+ elements.
3. **Nodal Steps:** Pick a Datum Node (0 V) → assign node voltages $V_1, V_2, \\dots$ → write KCL leaving each node: $\\frac{V_{\\text{node}} - V_{\\text{adj}}}{R} = I_{\\text{source}}$.
4. **GATE Tip:** Use Nodal Analysis when a circuit has fewer nodes than meshes, or many current sources.`;
  }

  if (q.includes('kvl') || q.includes('mesh')) {
    return `**KVL & Mesh Analysis Quick Guide:**
1. **KVL:** $\\sum V_{\\text{loop}} = 0$ (Conservation of Energy).
2. **Loop vs Mesh:** A Mesh is a closed loop with NO inner loops inside it (planar circuits only).
3. **Shared Branch Current:** $I_{xy} = I_1 - I_2$.
4. **Power Sign Convention:** $+ve$ Power = Load absorbing power; $-ve$ Power = Source delivering power.`;
  }

  if (q.includes('thevenin') || q.includes('r_th') || q.includes('v_th')) {
    return `**Thevenin's Theorem Quick Guide:**
1. **Linearity Rule:** Applies only to linear circuits (never directly across diodes/non-linear devices).
2. **Find $V_{\\text{th}}$:** Remove load $R_L$ and calculate open-circuit voltage $V_{oc}$ across A–B.
3. **Find $R_{\\text{th}}$:** Deactivate independent sources (Voltage Source → Short Circuit, Current Source → Open Circuit).
4. **With Dependent Sources:** Keep dependent sources ON and apply a $1\\text{ V}$ or $1\\text{ A}$ test source at A–B: $R_{\\text{th}} = V_{\\text{test}} / I_{\\text{test}}$.`;
  }

  return `**MYSTIC AI (GATE 2028 ECE Tutor):**
Great question! For your doubt on **"${question.slice(0, 80)}"**:
- Break the circuit down using **Nodal Analysis (KCL)** if there are fewer nodes, or **Mesh Analysis (KVL)** if there are fewer loops.
- For load-current problems, try **Thevenin's Theorem** ($I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}$).
- Check **Day 1–3 Notes** in the library above, or DM **@__mystic__edits** on Instagram for a 45-second Reel breakdown!

*(Tip for Admin: Add \`GEMINI_API_KEY\` in Vercel Environment Variables to unlock full live AI step-by-step solving for any GATE question.)*`;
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

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 600,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      return res.status(200).json({
        answer: builtInEceFallback(cleanQuestion),
        provider: 'builtin-ece',
      });
    }

    const data = await geminiRes.json();
    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      builtInEceFallback(cleanQuestion);

    return res.status(200).json({
      answer,
      provider: 'gemini',
    });
  } catch {
    return res.status(200).json({
      answer: builtInEceFallback(req.body?.question || 'GATE ECE'),
      provider: 'builtin-ece',
    });
  }
}

export const SUBJECTS = [
  { id: 'All', label: 'All', comingSoon: false },
  { id: 'Network Theory', label: 'Network Theory', comingSoon: false },
  { id: 'Signals & Systems', label: 'Signals & Systems (Coming Soon)', comingSoon: true },
  { id: 'Digital Circuits', label: 'Digital Circuits (Coming Soon)', comingSoon: true },
];

export const INSTAGRAM_PROFILE_URL =
  'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=';

export const INITIAL_NOTES = [
  {
    id: 'day-1',
    day: 1,
    subject: 'Network Theory',
    title: 'KCL & Nodal Analysis',
    partLabel: 'Part 1 & Part 2',
    summary:
      "Node (2+ elements) vs. Junction (3+ elements), Kirchhoff's Current Law (∑ I_in = ∑ I_out), Datum Node (0V) selection, 3-node KCL equations, Current Division Rule, and Nodal Analysis Problem #1 (I_10Ω = 0.1905 A).",
    tags: ['KCL', 'Nodal Analysis', 'Datum Node', 'Current Division'],
    readTime: '5 min read',
    reelButtonLabel: 'Watch Part 1 & 2 Reels',
    reels: [
      {
        label: 'Part 1: Node, Junction & KCL',
        url: 'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=',
        duration: '0:45',
        hook: 'Stop confusing Nodes with Junctions — visual KCL breakdown in 45s.',
      },
      {
        label: 'Part 2: 3-Node KCL & Problem #1',
        url: 'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=',
        duration: '0:45',
        hook: 'Step-by-step Nodal Analysis solving I_10Ω = 0.1905 A without sign errors.',
      },
    ],
    handwrittenImages: [],
    pdfUrl: '',
    fullNotes: {
      keyTakeaway:
        'Nodal Analysis applies KCL at every non-reference node using node voltages referenced to a single Datum Node (0 V).',
      sections: [
        {
          heading: '1. Node vs. Junction (GATE Concept Check)',
          points: [
            'Node: Any point in a circuit where 2 or more circuit elements connect.',
            'Junction (Principal Node): A point where 3 or more circuit elements meet — this is where current splits or combines.',
            'Every Junction is a Node, but not every Node is a Junction.',
          ],
        },
        {
          heading: "2. Kirchhoff's Current Law (KCL)",
          formula: '∑ I_in = ∑ I_out   (or   ∑ I_node = 0)',
          points: [
            'Based on the Law of Conservation of Charge — charge cannot accumulate at a node.',
            'Algebraic sum of all currents entering and leaving a closed surface or node at any instant is zero.',
          ],
        },
        {
          heading: '3. Datum Node (0 V) & 3-Node KCL Equations',
          points: [
            'Pick the node with the maximum number of branches (usually bottom rail) as the Datum / Reference Node (V_ref = 0 V).',
            'Assign unknown node voltages V1, V2, V3 to the remaining non-reference nodes.',
            'Assume all branch currents are leaving the node: (V_node - V_neighbor) / R.',
            'For N nodes (including reference), you need (N - 1) independent KCL equations.',
          ],
        },
        {
          heading: '4. Current Division Rule (CDR)',
          formula: 'I_1 = I_total × [ R_2 / (R_1 + R_2) ]   |   I_2 = I_total × [ R_1 / (R_1 + R_2) ]',
          points: [
            'Applies to two parallel branches fed by a total current I_total.',
            'Current divides in the inverse ratio of branch resistances (more current takes the lower resistance path).',
          ],
        },
      ],
      workedExample: {
        title: 'Nodal Analysis Problem #1',
        statement:
          'Find the current flowing through the 10 Ω branch (I_10Ω) using 3-node KCL equations.',
        steps: [
          'Step 1: Select the bottom rail as Datum Node (0 V) and label upper nodes V1, V2.',
          'Step 2: Write KCL at Node 1 & Node 2 in standard conductance form: ∑(V_node - V_adj)/R = I_source.',
          'Step 3: Solve the simultaneous linear equations for node voltages V1 and V2.',
          'Step 4: Compute branch current I_10Ω = (V1 - V2) / 10 Ω (or V_node / 10 Ω depending on branch placement).',
        ],
        finalAnswer: 'I_10Ω = 0.1905 A',
      },
    },
  },
  {
    id: 'day-2',
    day: 2,
    subject: 'Network Theory',
    title: 'KVL & Mesh Analysis',
    partLabel: 'Part 1 & Part 2',
    summary:
      "Loop vs. Mesh, Loop & Branch Currents (I_xy = I1 - I2), Ohm's Law (V = ±IR), Power sign convention (+ve Load vs. -ve Source), KVL Rise/Drop sign rules, 3-loop Mesh equations, Voltage Division Rule, and Mesh Problem #1 (I_2Ω = 0.395 A).",
    tags: ['KVL', 'Mesh Analysis', 'Voltage Division', 'Sign Convention'],
    readTime: '6 min read',
    reelButtonLabel: 'Watch Part 1 & 2 Reels',
    reels: [
      {
        label: 'Part 1: Loop vs. Mesh & KVL Sign Rules',
        url: 'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=',
        duration: '0:45',
        hook: 'Never flip a KVL sign again — Rise vs. Drop + Power convention explained.',
      },
      {
        label: 'Part 2: 3-Loop Mesh & Problem #1',
        url: 'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=',
        duration: '0:45',
        hook: 'Solving a 3-loop Mesh circuit cleanly to get I_2Ω = 0.395 A.',
      },
    ],
    handwrittenImages: [],
    pdfUrl: '',
    fullNotes: {
      keyTakeaway:
        'Mesh Analysis applies KVL around independent meshes (planar loops with no inner loops) to solve for mesh currents.',
      sections: [
        {
          heading: '1. Loop vs. Mesh & Branch Currents',
          formula: 'I_xy (shared branch) = I_1 - I_2',
          points: [
            'Loop: Any closed path in a circuit.',
            'Mesh: A closed path that contains no other loops inside it (valid only for planar circuits).',
            'Shared branch current is the algebraic difference of adjacent mesh currents: I_xy = I_1 - I_2.',
          ],
        },
        {
          heading: "2. Ohm's Law & Passive Power Sign Convention",
          formula: 'V = ± I·R   |   P = V·I',
          points: [
            'Ohm’s Law: V = +IR when current enters the +ve terminal (passive sign convention); V = -IR if opposite.',
            'Power (+ve): Element absorbs power (Load / Resistor).',
            'Power (-ve): Element delivers/supplies power (Active Source).',
          ],
        },
        {
          heading: '3. KVL Rise/Drop Rules & 3-Loop Mesh Equations',
          formula: '∑ V_loop = 0   (Sum of Voltage Rises = Sum of Voltage Drops)',
          points: [
            'Based on the Law of Conservation of Energy.',
            'Moving from - to + across a source = Voltage Rise (+V). Moving + to - across a resistor in direction of current = Voltage Drop (-IR).',
            'For 3 independent meshes, write 3 KVL equations in terms of I_1, I_2, I_3 and solve via Cramer’s Rule or matrix inversion.',
          ],
        },
        {
          heading: '4. Voltage Division Rule (VDR)',
          formula: 'V_1 = V_total × [ R_1 / (R_1 + R_2) ]   |   V_2 = V_total × [ R_2 / (R_1 + R_2) ]',
          points: [
            'Applies to resistors in series carrying the same current.',
            'Voltage drops divide in the direct ratio of resistances.',
          ],
        },
      ],
      workedExample: {
        title: 'Mesh Analysis Problem #1',
        statement:
          'Determine the current through the shared 2 Ω resistor (I_2Ω) in the 3-loop network.',
        steps: [
          'Step 1: Assign clockwise mesh currents I_1, I_2, and I_3 to the three meshes.',
          'Step 2: Write KVL equations for Mesh 1, Mesh 2, and Mesh 3 accounting for shared branch drops (I_1 - I_2, etc.).',
          'Step 3: Solve the 3×3 system to obtain mesh currents.',
          'Step 4: Compute branch current I_2Ω = I_1 - I_2 (or |I_2 - I_3| per branch location).',
        ],
        finalAnswer: 'I_2Ω = 0.395 A',
      },
    },
  },
  {
    id: 'day-3',
    day: 3,
    subject: 'Network Theory',
    title: "Thevenin's Theorem",
    partLabel: 'Part 1',
    summary:
      'Two-terminal linear network simplification into V_th in series with R_th, Linearity rule (not for diodes), Open-Circuit Voltage (V_oc), R_th source replacement rules (Voltage = Short, Current = Open), and 5Ω load current example (V_th = 26/3 V, R_th = 12 Ω, I_5Ω = 0.509 A).',
    tags: ['Thevenin', 'V_th', 'R_th', 'Linearity'],
    readTime: '5 min read',
    reelButtonLabel: 'Watch Reel',
    reels: [
      {
        label: "Part 1: Thevenin's Equivalent & 5Ω Load",
        url: 'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=',
        duration: '0:45',
        hook: 'Simplify any messy linear circuit into V_th + R_th in 3 clean steps.',
      },
    ],
    handwrittenImages: [],
    pdfUrl: '',
    fullNotes: {
      keyTakeaway:
        "Any two-terminal linear bilateral network can be replaced by an equivalent voltage source V_th in series with an equivalent resistance R_th.",
      sections: [
        {
          heading: '1. Linearity Rule & Scope',
          points: [
            'Applicable ONLY to linear circuits (R, L, C, linear dependent/independent sources).',
            'NOT applicable to non-linear elements like diodes, BJTs in saturation/cutoff, or varistors.',
            'Ideal when you want to find current/voltage across a single variable load resistor R_L without re-solving the whole network.',
          ],
        },
        {
          heading: '2. Finding V_th (Open-Circuit Voltage)',
          formula: 'V_th = V_oc   (across load terminals A-B with R_L removed)',
          points: [
            'Remove the load resistor R_L from terminals A and B.',
            'Calculate the open-circuit voltage V_AB = V_oc using Nodal or Mesh analysis.',
          ],
        },
        {
          heading: '3. Finding R_th (Source Replacement Rules)',
          points: [
            'Independent Voltage Source → Replace with a Short Circuit (0 V).',
            'Independent Current Source → Replace with an Open Circuit (0 A).',
            'Note: Dependent sources must NEVER be deactivated; use a 1 V / 1 A test source if dependent sources are present.',
          ],
        },
      ],
      workedExample: {
        title: '5 Ω Load Current Example',
        statement:
          'Find the current through the 5 Ω load resistor using Thevenin’s Theorem.',
        steps: [
          'Step 1: Remove the 5 Ω load resistor and compute open-circuit voltage: V_th = V_oc = 26 / 3 V (≈ 8.667 V).',
          'Step 2: Deactivate independent sources (short voltage sources, open current sources) and find equivalent resistance across terminals: R_th = 12 Ω.',
          'Step 3: Reconnect the 5 Ω load in series with V_th and R_th: I_5Ω = V_th / (R_th + R_L) = (26/3) / (12 + 5) = 26 / 51 A.',
        ],
        finalAnswer: 'V_th = 26/3 V,  R_th = 12 Ω,  I_5Ω = 0.509 A',
      },
    },
  },
  {
    id: 'day-4',
    day: 4,
    subject: 'Network Theory',
    title: "Norton's Theorem",
    partLabel: 'Part 1 — DC Circuits',
    summary:
      "Linear & bidirectional two-terminal equivalent (I_N in parallel with R_N), short-circuit current I_N, R_N rules, source transformation (I_N = V_th / R_th), and 5Ω load example.",
    tags: ['Norton', 'I_N', 'R_N', 'Source Transformation'],
    readTime: '5 min read',
    reelButtonLabel: 'Watch Reel',
    reels: [
      {
        label: "Part 1: Norton's Equivalent (DC Circuits)",
        url: 'https://www.instagram.com/__mystic__edits?lqvp=ZTJzdjhqcXhoNDg=',
        duration: '0:45',
        hook: 'Replace any linear two-terminal network with I_N in parallel with R_N in 3 steps.',
      },
    ],
    handwrittenImages: [],
    pdfUrl: '',
    fullNotes: {
      keyTakeaway:
        'Any linear and bidirectional two-terminal network can be replaced by an equivalent current source I_N in parallel with an equivalent resistance R_N.',
      sections: [
        {
          heading: "1. Statement & Applicability",
          points: [
            'A linear and bidirectional two-terminal network can be replaced by a single current source I_N in parallel with a resistor R_N across terminals a–b.',
            'Valid only for linear circuits (not non-linear elements like diodes).',
          ],
        },
        {
          heading: '2. Finding I_N & R_N',
          formula: 'I_N = I_sc   |   R_N = R_th   |   I_N = V_th / R_th',
          points: [
            'I_N (Norton Current): Short-circuit current flowing through a short placed across terminals a–b after removing load R_L.',
            'R_N (Norton Resistance): Equivalent resistance at terminals a–b with independent sources deactivated (Voltage source → Short, Current source → Open).',
            'Source Transformation links Thevenin and Norton directly: I_N = V_th / R_th and R_N = R_th.',
          ],
        },
      ],
      workedExample: {
        title: '5 Ω Load Current via Current Division',
        statement:
          'Reconnect the 5 Ω load resistor in parallel with I_N and R_N to find load current I_L.',
        steps: [
          'Step 1: Short terminals a–b and solve for short-circuit current I_N = I_sc.',
          'Step 2: Deactivate independent sources and compute R_N = R_th across terminals a–b.',
          'Step 3: Apply Current Division Rule across R_N and R_L (5 Ω): I_5Ω = I_N × [ R_N / (R_N + 5) ].',
        ],
        finalAnswer: 'I_5Ω = I_N × [ R_N / (R_N + 5) ]',
      },
    },
  },
];

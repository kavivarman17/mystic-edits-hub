export const GATE_ECE_SYLLABUS = [
  {
    section: 'Section 1',
    title: 'Engineering Mathematics',
    topics: [
      {
        label: 'Linear Algebra',
        detail:
          'Vector space, basis, linear dependence and independence, matrix algebra, eigen values and eigen vectors, rank, solution of linear equations - existence and uniqueness.',
      },
      {
        label: 'Calculus',
        detail:
          'Mean value theorems, theorems of integral calculus, evaluation of definite and improper integrals, partial derivatives, maxima and minima, multiple integrals, line, surface and volume integrals, Taylor series.',
      },
      {
        label: 'Differential Equations',
        detail:
          'Linear differential equations, Euler-Cauchy equation, Nonhomogeneous equations, methods of solution using variation of parameters, complementary function and particular integral, partial differential equations, variable separable method, initial and boundary value problems.',
      },
      {
        label: 'Vector Analysis',
        detail:
          "Vectors in plane and space, vector operations, gradient, divergence and curl, Gauss's, Green's and Stokes' theorems.",
      },
      {
        label: 'Complex Analysis',
        detail:
          "Analytic functions, Cauchy's integral theorem, Cauchy's integral formula, sequences, series, convergence tests, Taylor and Laurent series, residue theorem.",
      },
      {
        label: 'Probability and Statistics',
        detail:
          'Mean, median, mode, standard deviation, combinatorial probability, probability distributions, binomial distribution, Poisson distribution, exponential distribution, normal distribution, joint and conditional probability, correlation and regression analysis.',
      },
    ],
  },
  {
    section: 'Section 2',
    title: 'Networks, Signals and Systems',
    topics: [
      {
        label: 'Circuit Analysis',
        detail:
          "Node and mesh analysis, superposition, Thevenin's theorem, Norton's theorem, reciprocity. Sinusoidal steady state analysis: phasors, complex power, maximum power transfer.",
      },
      {
        label: 'Time and Frequency Domain Analysis of Linear Circuits',
        detail:
          'RL, RC and RLC circuits, solution of network equations using Laplace transform. Linear 2-port network parameters, wye-delta transformation.',
      },
      {
        label: 'LTI Systems',
        detail:
          'Definition and properties, causality, stability, impulse response, convolution, poles and zeroes, frequency response, group delay, phase delay.',
      },
      {
        label: 'Continuous-time Signals',
        detail:
          'Fourier series and Fourier transform, Nyquist sampling theorem, sampling and reconstruction.',
      },
      {
        label: 'Discrete-time Signals',
        detail: 'DTFT, DFT, z-transform, FIR and IIR filter design.',
      },
    ],
  },
  {
    section: 'Section 3',
    title: 'Electronic Devices',
    topics: [
      {
        label: 'Semiconductor Physics',
        detail:
          'Formation of energy bands in solids, energy bands in intrinsic and extrinsic semiconductors, equilibrium carrier concentration, direct and indirect band-gap semiconductors.',
      },
      {
        label: 'Carrier Transport',
        detail:
          'Diffusion current, drift current, mobility and resistivity, generation and recombination of carriers, Poisson and continuity equations.',
      },
      {
        label: 'Devices',
        detail:
          'P-N junction, Zener diode, BJT, MOS capacitor, MOSFET, scaling in MOSFETs, LED, photo diode and solar cell.',
      },
    ],
  },
  {
    section: 'Section 4',
    title: 'Analog Circuits',
    topics: [
      {
        label: 'Diode Circuits',
        detail: 'Clipping, clamping and rectifiers.',
      },
      {
        label: 'BJT and MOSFET Amplifiers',
        detail:
          'Biasing, AC coupling, small signal analysis, frequency response. Current mirrors and differential amplifiers.',
      },
      {
        label: 'Op-amp Circuits',
        detail:
          'Amplifiers, summers, differentiators, integrators, active filters, Schmitt trigger and oscillators, dominant-pole (Miller) compensation, phase margin.',
      },
    ],
  },
  {
    section: 'Section 5',
    title: 'Digital Circuits',
    topics: [
      {
        label: 'Number Representations & Combinational Circuits',
        detail:
          'Binary, integer and floating-point numbers. Boolean algebra, minimization of functions using Boolean identities and Karnaugh map, logic gates and their static CMOS implementations, arithmetic circuits, code converters, multiplexers, decoders.',
      },
      {
        label: 'Sequential Circuits',
        detail:
          'Latches and flip-flops, counters, shift-registers, finite state machines, propagation delay, setup and hold time, critical path delay.',
      },
      {
        label: 'Data Converters & Memories',
        detail:
          'Sample and hold circuits, ADCs and DACs. Semiconductor Memories: ROM, SRAM, DRAM.',
      },
      {
        label: 'Computer Organization',
        detail:
          'Machine instructions and addressing modes, ALU, data-path and control unit, instruction pipelining.',
      },
    ],
  },
  {
    section: 'Section 6',
    title: 'Control Systems',
    topics: [
      {
        label: 'Control Systems Core',
        detail:
          'Basic control system components; Feedback principle; Transfer function; Block diagram representation; Signal flow graph; Transient and steady-state analysis of LTI systems; Frequency response; Routh-Hurwitz and Nyquist stability criteria; Bode and root-locus plots; compensators, PID controller; State variable model and solution of state equation of LTI systems.',
      },
    ],
  },
  {
    section: 'Section 7',
    title: 'Communications',
    topics: [
      {
        label: 'Random Processes',
        detail:
          'Autocorrelation and power spectral density, properties of white noise, filtering of random signals through LTI systems.',
      },
      {
        label: 'Analog Communications',
        detail:
          'Amplitude modulation and demodulation, angle modulation and demodulation, spectra of AM and FM, super heterodyne receivers.',
      },
      {
        label: 'Information Theory',
        detail:
          'Entropy, source coding, mutual information and channel capacity theorem.',
      },
      {
        label: 'Digital Communications',
        detail:
          'PCM, DPCM, digital modulation schemes (ASK, PSK, FSK, QAM), bandwidth, inter-symbol interference, MAP, ML detection, matched filter receiver, SNR and BER. Fundamentals of error correction, Hamming codes, CRC.',
      },
    ],
  },
  {
    section: 'Section 8',
    title: 'Electromagnetics',
    topics: [
      {
        label: "Maxwell's Equations",
        detail:
          'Differential and integral forms and their interpretation, boundary conditions, wave equation, Poynting vector.',
      },
      {
        label: 'Plane Waves and Properties',
        detail:
          'Reflection and refraction, polarization, phase and group velocity, propagation through various media, skin depth.',
      },
      {
        label: 'Transmission Lines, Waveguides & Antennas',
        detail:
          'Equations, characteristic impedance, impedance matching, impedance transformation, S-parameters, Smith chart. Rectangular and circular waveguides, light propagation in optical fibers, dipole and monopole antennas, linear antenna arrays.',
      },
    ],
  },
];

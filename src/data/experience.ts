import type { Experience } from './types'

export const experience: Experience[] = [
  {
    company: 'EnCharge AI',
    location: 'Santa Clara, CA',
    url: 'https://www.encharge.ai',
    summary:
      'Validation infrastructure for first-silicon bring-up of EN100, a RISC-V based analog in-memory computing chip at a $100M+ Series B, DARPA-funded startup.',
    roles: [
      {
        title: 'Post-Silicon Validation & Analog Intern',
        period: 'May 2026 — Present',
        bullets: [
          'Drove validation infrastructure for first-silicon (EN100) bring-up and tape-out, validating SoC firmware against custom analog IP block behavior.',
          "Architected and independently built AnalogGUI — the analog team's primary interface to silicon during bring-up, deployed across all lab benches to configure hardware, run automated tests, visualize results, and debug R&D chips.",
          'Built 35+ reusable functions callable directly within AnalogGUI to measure voltages, run MVMs, and access a custom register stack — replacing fragmented manual scripts and saving hundreds of engineering hours.',
        ],
      },
      {
        title: 'Design Verification & Firmware Intern',
        period: 'June 2025 — May 2026',
        bullets: [
          'Converted 100+ SystemVerilog functions into a reusable C++ CSR access layer, standardizing low-level register interactions across simulation and validation and cutting script maintenance by 33%.',
          'Developed test scripts in a Cadence Xcelium RTL environment and debugged signal-level waveforms in SimVision, resolving 25+ firmware and register-level integration issues across SoC and analog IP blocks.',
          'Created a Python utility bus with register CMap generators and C++ test binaries for testing custom analog IP ahead of EN100 bring-up.',
          'Designed and deployed a Prometheus-integrated web dashboard tracking hardware usage across 35+ validation servers, plus regression scripts with automated Slack failure alerts.',
        ],
      },
    ],
    stack: ['C++', 'SystemVerilog', 'Python', 'RISC-V', 'Xcelium', 'SimVision', 'Prometheus'],
  },
  {
    company: 'InfoVision',
    location: 'Dallas, TX',
    summary: 'Generative-AI document intelligence for Fortune 500 data workflows.',
    roles: [
      {
        title: 'AI & NLP Engineering Intern',
        period: 'June 2023 — August 2023',
        bullets: [
          'Built an automated document-evaluation system with LlamaIndex, LangChain, and the OpenAI API, processing multiple file types to cut review time and improve analysis accuracy.',
          'Engineered a document indexing and search system enabling queries across 1,000+ pages of PDFs and text using memory-aware LLM retrieval.',
          'Worked with the Generative AI team to optimize data-driven workflows for Fortune 500 clients using advanced NLP extraction techniques.',
        ],
      },
    ],
    stack: ['Python', 'LlamaIndex', 'LangChain', 'OpenAI API', 'NLP'],
  },
]

export const awards = [
  {
    title: '3× 1st Place — Texas TSA Software Development',
    detail:
      'Award-winning ML applications: exercise-posture feedback from camera input (9th nationally, 2022) and real-time sign-language translation (national finalist, 2023 & 2024).',
  },
  {
    title: '1st Place — 2023 Texas TSA RC Car Racing',
    detail: 'High-performance RC car with custom-designed components and tuned speed dynamics.',
  },
  {
    title: 'OneHacks International Hackathon Winner',
    detail: 'Annual international hackathon win; National Honor Society member.',
  },
]

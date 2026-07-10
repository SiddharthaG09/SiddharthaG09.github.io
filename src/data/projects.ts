import type { Project } from './types'

/**
 * All content mined from the actual repos — every metric is a real measured
 * number found in the project's README/BENCHMARKS/test output, never invented.
 */
export const projects: Project[] = [
  {
    slug: 'orderbook-engine',
    name: 'orderbook-engine',
    status: 'complete',
    tagline: 'Nanosecond-scale C++20 matching engine, tested against a reference oracle',
    description:
      'A limit order book and price-time-priority matching engine built on a band-limited contiguous price ladder with occupancy bitmaps and a slab-pooled order store using 32-bit indices. Correctness is enforced differentially: ~115k seeded random operations replay through both the engine and a naive std::map reference, requiring identical trades, BBO, and depth after every op.',
    stack: ['C++20', 'pybind11', 'Python', 'Google Benchmark', 'GoogleTest', 'CMake'],
    metrics: [
      { label: 'AddCancel throughput, 100k-order book', value: '37.8M ops/s' },
      { label: 'Add latency p50 / p99', value: '42 / 208 ns' },
      { label: 'Speedup vs std::map reference', value: '1.9–3.6×' },
      { label: 'Differential replay ops, zero divergence', value: '~115k' },
    ],
    highlights: [
      'Best-price discovery is a single countr_zero scan over a 64-levels-per-word occupancy bitmap — no tree walk',
      'Slab pool with intrusive FIFO queues and 32-bit indices: each order costs exactly 40 bytes and cancel-by-id is O(1)',
      "Latency harness first measures the clock's own 41 ns tick (Apple Silicon 24 MHz timebase) — '<42 ns' means sub-tick, not fabricated precision",
      'pybind11 backtest harness keeps a negative result: mean reversion loses ~3 ticks/lot to taker costs, and the writeup attributes exactly why',
    ],
    category: 'systems',
    githubUrl: 'https://github.com/SiddharthaG09/orderbook-engine',
    featured: true,
  },
  {
    slug: 'rv32i-core',
    name: 'rv32i-core',
    status: 'complete',
    tagline: '5-stage pipelined RISC-V CPU, lockstep-verified against a golden ISS',
    description:
      'A from-scratch RV32I CPU in synthesizable SystemVerilog: first a single-cycle core, then a classic 5-stage pipeline with full forwarding, load-use stalls, and 2-cycle branch flush. Every retired instruction on both cores is checked in lockstep against an independently written C++ golden-model ISS via a Verilator testbench.',
    stack: ['SystemVerilog', 'Verilator', 'C++17', 'RISC-V GCC', 'yosys', 'sv2v'],
    metrics: [
      { label: 'Random instructions, zero mismatches', value: '100k+' },
      { label: 'rv32ui per-instruction suite', value: '37/37' },
      { label: 'Pipeline CPI on compiled C (fib/memcpy/sieve)', value: '1.37–1.49' },
      { label: 'Critical path, pipeline vs single-cycle', value: '80 vs 88 levels' },
    ],
    highlights: [
      'Per-instruction lockstep co-simulation: PC, instruction word, register writeback, and load/store address compared after every retirement — first mismatch prints a full architectural diff',
      'Full hazard handling: EX/MEM + MEM/WB forwarding with closer-stage priority, load-use bubbles, EX-resolved branches, write-first regfile',
      'Constrained-random instruction streams with reproducible seeds caught a real store-ordering bug during bring-up',
      'yosys synthesis quantifies the tradeoff: ~13% more cells buys an 88→80-level (~9% shorter) critical path',
    ],
    category: 'hardware',
    githubUrl: 'https://github.com/SiddharthaG09/rv32i-core',
    featured: true,
  },
  {
    slug: 'axi-dma-dv',
    name: 'axi-dma-dv',
    status: 'complete',
    tagline: 'DV bench that found 7 real RTL bugs — and proves its CDC with formal',
    description:
      'A UVM-architecture verification environment (pyuvm + cocotb) for a dual-clock, two-channel DMA engine, plus SymbiYosys formal proofs and a 51-mutant mutation campaign that scores the bench itself. The bench found 7 real RTL bugs — including a CSR decode aliasing hole that simulation missed but a spec-side formal property counterexampled in under a second.',
    stack: ['SystemVerilog', 'pyuvm', 'cocotb', 'SymbiYosys', 'Icarus Verilog', 'Python'],
    metrics: [
      { label: 'Regression runs green', value: '480/480' },
      { label: 'Real RTL bugs found by the bench', value: '7' },
      { label: 'Functional coverage bins closed', value: '69/69' },
      { label: 'Mutation kill rate (excl. equivalents)', value: '38/46 · 83%' },
    ],
    highlights: [
      'Async-FIFO CDC prim proved by k-induction (depth 12) under free-running clocks via clk2fflogic, including 2-symbol data integrity with a solver-chosen anyconst slot index',
      'Mutation campaign of 51 hand-picked RTL mutants scores the bench itself — every survivor triaged: 5 proven equivalent, 3 killable only by formal, 3 invisible without metastability modeling, 2 fairness holes named as future work',
      'Formal CSR decode property written from the register map (not the RTL) found the bug simulation missed: unaligned addresses aliasing onto channel registers',
      'Full pyuvm bench: reactive memory slave with backpressure profiles and error injection, scoreboard shadowing the CSR bus against a pytest-verified Python reference model',
    ],
    category: 'hardware',
    githubUrl: 'https://github.com/SiddharthaG09/axi-dma-dv',
    featured: true,
  },
  {
    slug: 'smolcuda',
    name: 'smolcuda',
    status: 'complete',
    tagline: 'CUDA-style LLM inference kernels on a hand-built CPU emulator',
    description:
      'A transformer inference engine for SmolLM2-135M written in the CUDA programming model — grids, blocks, shared memory, __syncthreads__ — running on cpuda, a CPU emulator of that execution model built first because no GPU was available. Kernels cover tiled GEMM, online softmax, fused flash-style attention, RoPE, GQA, and ring/paged KV caches.',
    stack: ['C++20', 'CUDA programming model', 'CMake', 'GoogleTest', 'Python'],
    metrics: [
      { label: 'Prefill, threaded C++ path, 8 threads', value: '453 tok/s' },
      { label: 'Fused vs naive attention (emulated)', value: '3.5×' },
      { label: 'Paged KV cache overhead vs ring', value: '1.1%' },
      { label: 'GoogleTest cases via ctest', value: '175' },
    ],
    highlights: [
      'cpuda emulator with two engines: serial for sync-free kernels, and a barrier engine running one OS thread per logical CUDA thread with a std::barrier at every __syncthreads() — validated by a kernel that provably fails under any cheated barrier',
      'Fused flash-style attention walks K/V in tiles with online softmax and never materializes the score matrix — matches the naive oracle bit-for-bit',
      'Three-link correctness chain: kernels vs scalar references, kernel-built forward vs an independent C++ path, and that path vs committed PyTorch golden logits with token-for-token greedy decode parity',
      'From-scratch byte-level BPE tokenizer, safetensors loader, and vLLM-style paged KV cache with freelist allocator — the only external dependency is GoogleTest',
    ],
    category: 'systems',
    githubUrl: 'https://github.com/SiddharthaG09/smolcuda',
    featured: true,
  },
  {
    slug: 'logitscope',
    name: 'logitscope',
    status: 'complete',
    tagline: 'An oscilloscope for transformers: watch a local LLM think, token by token',
    description:
      'A hand-rolled generation loop (explicit KV cache, unit-tested sampling) runs SmolLM2 or Qwen3 on Apple MPS with forward hooks capturing logit-lens, attention, and residual-stream state per token. Frames stream over a custom binary WebSocket protocol to a Canvas2D frontend with an entropy-colored token stream, logit-lens waterfall, attention ribbons, and a fork explorer that branches generation from any rejected candidate.',
    stack: ['PyTorch (MPS)', 'FastAPI', 'WebSockets', 'React', 'TypeScript', 'Canvas2D', 'Playwright'],
    metrics: [
      { label: 'Scrub-back: LRU hit vs recompute', value: '354× faster' },
      { label: 'Prefill throughput (135M, MPS)', value: '3,842 tok/s' },
      { label: 'Wire payload vs JSON, per token', value: '5.2× smaller' },
      { label: 'Tests across pytest, vitest, Playwright', value: '206' },
    ],
    highlights: [
      "Hand-rolled generation loop that owns the KV cache — model.generate() bypassed so capture hooks, forced tokens for forking, and per-token streaming all work",
      "Logit-lens waterfall: forward hooks on every decoder layer decode each layer's intermediate guess via the model's final norm + unembedding",
      'Custom wire protocol — JSON control frames plus binary f16+gzip tensor frames with byte-deterministic encoding, cutting a token from 6,137 B to 1,182 B',
      'Record/replay mode logs every WebSocket byte to JSONL and replays with no torch import — the Playwright e2e drives the full UI against a committed recording, zero downloads',
    ],
    category: 'fullstack',
    githubUrl: 'https://github.com/SiddharthaG09/logitscope',
    featured: true,
  },
  {
    slug: 'cortex-m-rtos',
    name: 'cortex-m-rtos',
    status: 'complete',
    tagline: 'Preemptive RTOS: 13-instruction context switch, O(1) scheduler, PI mutexes',
    description:
      'A preemptive RTOS kernel for ARM Cortex-M3 written from scratch in C and ARMv7-M assembly, running on QEMU with no hardware required. Hand-written PendSV/SVC context switch, an O(1) CLZ-bitmap scheduler with 32 priority levels, and priority-inheritance mutexes with transitive donation — demonstrated live with PI on vs off on real UART output.',
    stack: ['C', 'ARMv7-M ASM', 'Cortex-M3', 'QEMU', 'arm-none-eabi-gcc'],
    metrics: [
      { label: 'Steady-state context switch (PendSV)', value: '13 instructions' },
      { label: 'Inversion bound, PI on vs off', value: '0 vs 7 preemptions' },
      { label: 'Host unit checks + QEMU integration tests', value: '130 + 8' },
      { label: 'Scheduler pick, any task count', value: 'O(1) via CLZ' },
    ],
    highlights: [
      'The 13-instruction switch is counted from actual disassembly by a script, so the number cannot drift from the code',
      'Priority inheritance with transitive donation across ownership chains, verified side-by-side against the same kernel built with PI off',
      'Two-layer test strategy split at the architecture boundary: host units against a mock port, integration asserted on captured UART marker sequences',
    ],
    category: 'embedded',
    githubUrl: 'https://github.com/SiddharthaG09/cortex-m-rtos',
    featured: false,
  },
  {
    slug: 'lsm-kv',
    name: 'lsm-kv',
    status: 'complete',
    tagline: 'Crash-safe LSM-tree storage engine, proven by byte-level fault injection',
    description:
      'An embedded LSM-tree key-value store in Rust with zero runtime dependencies — CRC-32 and Bloom filter implemented from scratch. Every I/O call goes through a pluggable storage trait, enabling a fault-injection backend that truncates the WAL at every byte boundary near record edges and simulates power loss mid-rename.',
    stack: ['Rust', 'proptest', 'criterion'],
    metrics: [
      { label: 'Measured write amplification', value: '2.38×' },
      { label: 'Scan throughput', value: '1.1M entries/s' },
      { label: 'Tests incl. crash + property suites', value: '68' },
      { label: 'Runtime dependencies', value: '0' },
    ],
    highlights: [
      'Systematic crash testing: WAL truncated at every byte boundary near record edges — no panics, synced writes survive, prefix consistency holds',
      'Atomic MANIFEST swap via write-then-rename, with recovery that handles interrupted renames by comparing sequence numbers',
      'Property-based model testing against a BTreeMap reference found two real bugs during development — including a BTreeMap::range panic on inverted scan bounds',
    ],
    category: 'systems',
    githubUrl: 'https://github.com/SiddharthaG09/lsm-kv',
    featured: false,
  },
  {
    slug: 'gridlock',
    name: 'gridlock',
    status: 'complete',
    tagline: 'Place-and-route from scratch: FM bisection, annealing, PathFinder, Elmore STA',
    description:
      'A place-and-route flow for gate-level netlists in C++20 with no EDA libraries: FM-driven recursive bisection, VPR-style adaptive simulated annealing, tetris legalization, PathFinder global routing with negotiated congestion, Elmore parasitics, and static timing analysis feeding net weights back into placement.',
    stack: ['C++20', 'CMake', 'GoogleTest'],
    metrics: [
      { label: 'ISCAS-85 benches routed, zero overflow', value: '11/11' },
      { label: 'Timing-driven passes on c7552', value: '−6.7% delay' },
      { label: 'c7552 place + route + STA, end to end', value: '~0.8 s' },
      { label: 'Tests passing', value: '117' },
    ],
    highlights: [
      'Full Fiduccia–Mattheyses implementation — gain buckets, cell locking, best-prefix rollback — driving recursive bisection, then a VPR-style adaptive annealer refines on the site grid',
      "PathFinder-style negotiated congestion: on c880's raw bisection placement squeezed to capacity 8, overflow negotiates down 20→11→8→4→1→0 over six rip-up rounds",
      'Deterministic everywhere: every stochastic stage takes a seed, and a golden regression runs the full flow on all 11 benches against checked-in numbers',
    ],
    category: 'hardware',
    githubUrl: 'https://github.com/SiddharthaG09/gridlock',
    featured: false,
  },
  {
    slug: 'chipshop',
    name: 'chipshop',
    status: 'complete',
    tagline: 'Byte-pipeline puzzle game on a deterministic, double-buffered logic simulator',
    description:
      'A Zachtronics-style browser puzzle game about soldering byte pipelines on a grid: placements compile to a netlist with single-driver enforcement, then run in double-buffered read/commit ticks so signals move exactly one cell per tick. The interactive browser run and the headless CI checker are the same step loop, so a win in the UI reproduces tick-for-tick in tests.',
    stack: ['TypeScript', 'Canvas', 'Vite', 'Vitest', 'fast-check', 'Playwright'],
    metrics: [
      { label: 'Vitest units + Playwright e2e', value: '203 + 9' },
      { label: 'Campaign puzzles with par-enforced refs', value: '9' },
      { label: 'Share code, gzipped into a URL fragment', value: '79–108 chars' },
    ],
    highlights: [
      'Netlist compiler flood-fills wire cells into single-driver nets, reports short circuits with every offending cell, and derives per-cell delay from BFS distance',
      'Double-buffered tick semantics make an 8-tick register feedback loop in the finale work with zero special-casing',
      'fast-check properties (compile idempotence, determinism) plus golden tests that pin the exact binary/gzip/base64url encoding of every reference solution',
    ],
    category: 'fullstack',
    githubUrl: 'https://github.com/SiddharthaG09/chipshop',
    featured: false,
  },
  {
    slug: 'neetcode-tracker',
    name: 'neetcode-tracker',
    status: 'complete',
    tagline: 'FSRS-4.5 spaced-repetition scheduler driving a practice tracker',
    description:
      'A full-stack practice tracker whose core is a from-scratch implementation of the FSRS-4.5 spaced-repetition algorithm — recall stability, post-lapse stability, and difficulty mean-reversion with the 19 published weights — as a pure typed Python module. FastAPI + JWT backend, strict-TypeScript React frontend with a hand-built SVG forecast chart and heatmap. Zero chart or UI libraries.',
    stack: ['Python', 'FastAPI', 'React 18', 'TypeScript', 'SQLite', 'Playwright'],
    metrics: [
      { label: 'Automated tests across three layers', value: '96' },
      { label: 'FSRS-4.5 weights implemented', value: '19' },
      { label: 'Problems scheduled by the algorithm', value: '150' },
    ],
    highlights: [
      'FSRS-4.5 written from the published update equations as a dependency-free module with 36 unit and property tests',
      'Review flow surfaces the FSRS-predicted next interval on each rating button before you answer',
      'SVG due-load forecast chart and 26-week heatmap built in raw CSS grid — no chart libraries',
    ],
    category: 'fullstack',
    githubUrl: 'https://github.com/SiddharthaG09/neetcode-tracker',
    featured: false,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const gridProjects = projects.filter((p) => !p.featured)

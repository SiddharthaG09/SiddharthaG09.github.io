import type { Project } from './types'

/**
 * Every number in here is a real measured result from the project's repo
 * (README / BENCHMARKS / test output), re-verified against the source. If a
 * repo didn't measure it, the site doesn't say it.
 */
export const projects: Project[] = [
  {
    slug: 'orderbook-engine',
    name: 'orderbook-engine',
    status: 'complete',
    tagline: 'A C++20 order book that matches orders in nanoseconds',
    description:
      'A limit order book and matching engine in C++20. Instead of the usual tree it runs on a flat price ladder with occupancy bitmaps, so finding the best price is a single bit-scan. To prove it works I replay ~115k random operations through my engine and a dead-simple std::map version side by side, and they have to agree on every trade, every BBO, and every level of depth after every single op.',
    stack: ['C++20', 'pybind11', 'Python', 'Google Benchmark', 'GoogleTest', 'CMake'],
    metrics: [
      { label: 'AddCancel throughput, 100k-order book', value: '37.8M ops/s' },
      { label: 'Add latency p50 / p99', value: '42 / 208 ns' },
      { label: 'Speedup vs std::map reference', value: '1.9–3.6×' },
      { label: 'Differential replay ops, zero divergence', value: '~115k' },
    ],
    highlights: [
      'Best-price discovery is one countr_zero over an occupancy bitmap. No tree walk.',
      'Every order lives in a slab pool at exactly 40 bytes, and cancel-by-id is O(1)',
      "The latency harness measures the clock's own 41 ns tick first, so '<42 ns' means faster than the clock can see, not made-up precision",
      'The backtest keeps a losing strategy in the results on purpose, with the writeup explaining exactly where the money goes',
    ],
    category: 'systems',
    githubUrl: 'https://github.com/SiddharthaG09/orderbook-engine',
    featured: true,
  },
  {
    slug: 'rv32i-core',
    name: 'rv32i-core',
    status: 'complete',
    tagline: 'A RISC-V CPU in SystemVerilog, verified against its own golden model',
    description:
      'A RISC-V CPU I wrote twice in SystemVerilog: first a simple single-cycle core, then a proper 5-stage pipeline with forwarding, load-use stalls, and branch flushes. Every instruction that retires is checked in lockstep against a C++ golden-model ISS I wrote separately, so the first wrong register write or PC prints a full diff of the machine state.',
    stack: ['SystemVerilog', 'Verilator', 'C++17', 'RISC-V GCC', 'yosys', 'sv2v'],
    metrics: [
      { label: 'Random instructions, zero mismatches', value: '100k+' },
      { label: 'rv32ui per-instruction suite', value: '37/37' },
      { label: 'Pipeline CPI on compiled C (fib/memcpy/sieve)', value: '1.37–1.49' },
      { label: 'Critical path, pipeline vs single-cycle', value: '80 vs 88 levels' },
    ],
    highlights: [
      'Lockstep co-simulation checks PC, instruction, register writeback, and memory address after every retired instruction, on both cores',
      'Full hazard handling: EX/MEM and MEM/WB forwarding, load-use bubbles, branches resolved in EX with a 2-cycle flush',
      'Constrained-random instruction streams with reproducible seeds caught a real store-ordering bug during bring-up',
      'yosys synthesis puts numbers on the tradeoff: ~13% more cells for an 88 to 80 level critical path',
    ],
    category: 'hardware',
    githubUrl: 'https://github.com/SiddharthaG09/rv32i-core',
    featured: true,
  },
  {
    slug: 'axi-dma-dv',
    name: 'axi-dma-dv',
    status: 'complete',
    tagline: 'A DV bench that found 7 real RTL bugs, then proved the CDC with formal',
    description:
      'A verification environment for a dual-clock, two-channel DMA engine, built the way real DV teams do it: a pyuvm + cocotb bench with a scoreboard and reference model, SymbiYosys formal proofs on the side, and a 51-mutant mutation campaign to grade the bench itself. It found 7 real RTL bugs, including one that simulation never caught but formal counterexampled in under a second.',
    stack: ['SystemVerilog', 'pyuvm', 'cocotb', 'SymbiYosys', 'Icarus Verilog', 'Python'],
    metrics: [
      { label: 'Regression runs green', value: '480/480' },
      { label: 'Real RTL bugs found by the bench', value: '7' },
      { label: 'Functional coverage bins closed', value: '69/69' },
      { label: 'Mutation kill rate (excl. equivalents)', value: '38/46 · 83%' },
    ],
    highlights: [
      'The async-FIFO clock crossing is proved by k-induction at depth 12 under free-running clocks, data integrity included',
      'A 51-mutant campaign grades the bench itself, and every survivor is triaged with a reason: 5 equivalent, 3 formal-only, 3 need metastability modeling, 2 named as future work',
      'The formal CSR decode property was written from the register map, not the RTL, which is exactly why it caught the aliasing bug simulation missed',
      'Reactive memory slave with backpressure profiles and error injection, scoreboarded against a pytest-verified Python reference model',
    ],
    category: 'hardware',
    githubUrl: 'https://github.com/SiddharthaG09/axi-dma-dv',
    featured: true,
  },
  {
    slug: 'smolcuda',
    name: 'smolcuda',
    status: 'complete',
    tagline: 'LLM inference in the CUDA model, on a CPU emulator I built first',
    description:
      'A transformer inference engine for SmolLM2-135M written in the CUDA programming model: grids, blocks, shared memory, __syncthreads__. I had no GPU on hand, so I first built cpuda, a CPU emulator of that execution model, then wrote the kernels on top: tiled GEMM, online softmax, fused flash-style attention, RoPE, GQA, and ring and paged KV caches.',
    stack: ['C++20', 'CUDA programming model', 'CMake', 'GoogleTest', 'Python'],
    metrics: [
      { label: 'Prefill, threaded C++ path, 8 threads', value: '453 tok/s' },
      { label: 'Fused vs naive attention (emulated)', value: '3.5×' },
      { label: 'Paged KV cache overhead vs ring', value: '1.1%' },
      { label: 'GoogleTest cases via ctest', value: '175' },
    ],
    highlights: [
      'cpuda runs one OS thread per CUDA thread with a real barrier at every __syncthreads(), validated by a kernel that provably fails if the barrier cheats',
      'The fused attention never materializes the score matrix and still matches the naive oracle bit for bit',
      'Three-link parity chain: kernels vs scalar references, the kernel forward vs an independent C++ path, and that path vs PyTorch golden logits on real weights, token for token',
      'Tokenizer, safetensors loader, and JSON parser all from scratch. The only dependency in the build is GoogleTest.',
    ],
    category: 'systems',
    githubUrl: 'https://github.com/SiddharthaG09/smolcuda',
    featured: true,
  },
  {
    slug: 'logitscope',
    name: 'logitscope',
    status: 'complete',
    tagline: 'Run a small LLM locally and watch it think, token by token',
    description:
      'An oscilloscope for transformers. A hand-rolled generation loop runs SmolLM2 or Qwen3 on Apple MPS with hooks capturing logit-lens, attention, and residual-stream state for every token, streamed over a custom binary WebSocket protocol into a canvas UI: an entropy-colored token stream, a logit-lens waterfall, attention ribbons, and a fork explorer that branches generation from any token the model almost picked.',
    stack: ['PyTorch (MPS)', 'FastAPI', 'WebSockets', 'React', 'TypeScript', 'Canvas2D', 'Playwright'],
    metrics: [
      { label: 'Scrub-back: LRU hit vs recompute', value: '354× faster' },
      { label: 'Prefill throughput (135M, MPS)', value: '3,842 tok/s' },
      { label: 'Wire payload vs JSON, per token', value: '5.2× smaller' },
      { label: 'Tests across pytest, vitest, Playwright', value: '206' },
    ],
    highlights: [
      'I bypassed model.generate() and own the KV cache myself, so capture hooks, forced tokens, and per-token streaming all just work',
      'The wire protocol is binary f16 plus gzip, byte-deterministic, and cuts a token from 6,137 B to 1,182 B',
      'Scrubbing back through history is a 1.3 ms cache lookup instead of a 468 ms recompute',
      'Record/replay logs every WebSocket byte, so the full UI e2e runs against a committed recording with no model weights at all',
    ],
    category: 'fullstack',
    githubUrl: 'https://github.com/SiddharthaG09/logitscope',
    featured: true,
  },
  {
    slug: 'cortex-m-rtos',
    name: 'cortex-m-rtos',
    status: 'complete',
    tagline: 'A preemptive RTOS from scratch: 13-instruction context switch, O(1) scheduler',
    description:
      'A preemptive RTOS kernel for ARM Cortex-M3, written from scratch in C and ARMv7-M assembly and run on QEMU so nobody needs hardware to try it. The context switch is 13 instructions, the scheduler picks the highest-priority task with a single CLZ, and the mutexes do priority inheritance, demonstrated live by building the same test with PI on and off and comparing the UART output.',
    stack: ['C', 'ARMv7-M ASM', 'Cortex-M3', 'QEMU', 'arm-none-eabi-gcc'],
    metrics: [
      { label: 'Steady-state context switch (PendSV)', value: '13 instructions' },
      { label: 'Inversion bound, PI on vs off', value: '0 vs 7 preemptions' },
      { label: 'Host unit checks + QEMU integration tests', value: '130 + 8' },
      { label: 'Scheduler pick, any task count', value: 'O(1) via CLZ' },
    ],
    highlights: [
      'The 13-instruction count comes from a script that reads the actual disassembly, so it can never drift from the code',
      'Priority inheritance donates transitively across ownership chains, and the PI-off build shows exactly what goes wrong without it',
      'Kernel logic is unit-tested on the host against a mock port layer; integration tests boot real ELFs in QEMU and assert on UART markers',
    ],
    category: 'embedded',
    githubUrl: 'https://github.com/SiddharthaG09/cortex-m-rtos',
    featured: false,
  },
  {
    slug: 'lsm-kv',
    name: 'lsm-kv',
    status: 'complete',
    tagline: 'A crash-safe LSM-tree store in Rust, proven by byte-level fault injection',
    description:
      'An LSM-tree key-value store in Rust with zero runtime dependencies, CRC-32 and Bloom filter included. All I/O goes through a storage trait, which lets a fault-injection backend truncate the write-ahead log at every single byte boundary and simulate power loss mid-rename. The store has to come back consistent every time.',
    stack: ['Rust', 'proptest', 'criterion'],
    metrics: [
      { label: 'Measured write amplification', value: '2.38×' },
      { label: 'Scan throughput', value: '1.1M entries/s' },
      { label: 'Tests incl. crash + property suites', value: '68' },
      { label: 'Runtime dependencies', value: '0' },
    ],
    highlights: [
      'Crash testing is systematic, not vibes: every byte-boundary truncation near a record edge must recover with no panics and no lost synced writes',
      'The MANIFEST swaps atomically via write-then-rename, and recovery handles the rename being interrupted',
      'Property tests against a BTreeMap model found two real bugs during development, including a range panic on inverted scan bounds',
    ],
    category: 'systems',
    githubUrl: 'https://github.com/SiddharthaG09/lsm-kv',
    featured: false,
  },
  {
    slug: 'gridlock',
    name: 'gridlock',
    status: 'complete',
    tagline: 'Place-and-route from scratch: partitioning, annealing, PathFinder, STA',
    description:
      'A place-and-route flow for gate-level netlists in C++20 with no EDA libraries. Fiduccia–Mattheyses partitioning drives recursive bisection, a VPR-style annealer refines it, tetris legalization makes it legal, PathFinder routes it with negotiated congestion, and an Elmore-delay STA feeds timing back into placement.',
    stack: ['C++20', 'CMake', 'GoogleTest'],
    metrics: [
      { label: 'ISCAS-85 benches routed, zero overflow', value: '11/11' },
      { label: 'Timing-driven passes on c7552', value: '−6.7% delay' },
      { label: 'c7552 place + route + STA, end to end', value: '~0.8 s' },
      { label: 'Tests passing', value: '117' },
    ],
    highlights: [
      'The FM partitioner is the real algorithm: gain buckets, cell locking, best-prefix rollback',
      "Squeeze c880's raw bisection placement to capacity 8 and you can watch PathFinder negotiate the overflow down 20, 11, 8, 4, 1, 0",
      'Every stochastic stage takes a seed, and a golden regression runs the whole flow on all 11 benches against checked-in numbers',
    ],
    category: 'hardware',
    githubUrl: 'https://github.com/SiddharthaG09/gridlock',
    featured: false,
  },
  {
    slug: 'chipshop',
    name: 'chipshop',
    status: 'complete',
    tagline: 'A circuit puzzle game on a deterministic logic simulator',
    description:
      'A Zachtronics-style browser puzzle game about soldering byte pipelines onto a grid. Placements compile into a wire netlist with short-circuit detection, then run in double-buffered ticks so signals move exactly one cell per tick, every time. The browser game and the headless test runner share the same simulation loop, so a win in the UI reproduces tick for tick in CI.',
    stack: ['TypeScript', 'Canvas', 'Vite', 'Vitest', 'fast-check', 'Playwright'],
    metrics: [
      { label: 'Vitest units + Playwright e2e', value: '203 + 9' },
      { label: 'Campaign puzzles with par-enforced refs', value: '9' },
      { label: 'Share code, gzipped into a URL fragment', value: '79–108 chars' },
    ],
    highlights: [
      'The netlist compiler flood-fills wire nets, enforces one driver per net, and reports every offending cell on a short',
      'Double-buffered ticks make an 8-tick feedback loop in the finale work with zero special-casing',
      'Solutions serialize to 79 to 108 character share codes: binary layout, gzipped, base64url, small enough for a URL',
    ],
    category: 'fullstack',
    githubUrl: 'https://github.com/SiddharthaG09/chipshop',
    featured: false,
  },
  {
    slug: 'neetcode-tracker',
    name: 'neetcode-tracker',
    status: 'complete',
    tagline: 'A practice tracker scheduled by a spaced-repetition algorithm I implemented myself',
    description:
      'A NeetCode-150 practice tracker built around FSRS-4.5, the spaced-repetition algorithm, implemented from the published equations with all 19 default weights. A FastAPI backend schedules each problem to the day it actually needs review, and a strict-TypeScript React frontend renders the review flow and a stats dashboard where every chart is hand-drawn SVG. No chart libraries anywhere.',
    stack: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'SQLite', 'Playwright'],
    metrics: [
      { label: 'Automated tests across three layers', value: '96' },
      { label: 'FSRS-4.5 weights implemented', value: '19' },
      { label: 'Problems scheduled by the algorithm', value: '150' },
    ],
    highlights: [
      'FSRS-4.5 lives in a pure, dependency-free Python module with 36 unit and property tests',
      'After every answer the app shows what your next interval would have been for all four ratings, straight from the algorithm',
      'The due-load forecast chart and 26-week activity heatmap are raw SVG and CSS grid',
    ],
    category: 'fullstack',
    githubUrl: 'https://github.com/SiddharthaG09/neetcode-tracker',
    featured: false,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const gridProjects = projects.filter((p) => !p.featured)

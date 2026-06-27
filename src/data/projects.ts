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
    tagline: 'C++20 limit order book — 37.8M ops/s, verified against an oracle',
    description:
      'A limit order book and price-time-priority matching engine built around a band-limited contiguous price ladder with occupancy bitmaps, a slab allocator with intrusive FIFO queues, and 32-bit index links instead of pointers. A differential suite replays ~115k seeded random operations through both the engine and a naive std::map oracle, asserting identical trades, BBO, and depth after every op.',
    stack: ['C++20', 'pybind11', 'Python', 'Google Benchmark', 'GoogleTest', 'CMake'],
    metrics: [
      { label: 'AddCancel throughput, 100k-order book', value: '37.8M ops/s' },
      { label: 'Speedup vs std::map reference', value: '1.9–3.6×' },
      { label: 'ioc_take latency p50', value: '<42 ns' },
      { label: 'Differential replay ops, zero divergence', value: '~115k' },
    ],
    highlights: [
      'Best-price discovery is a single countr_zero scan over a 64-levels-per-word occupancy bitmap — no tree walk',
      'Slab pool with intrusive FIFO queues and 32-bit indices: each order costs exactly 40 bytes and cancel-by-id is O(1)',
      'Benchmarks account for the 41 ns Apple Silicon clock tick, report p50–p99.9 over 2.1M samples, and explain tail maxima instead of hiding them',
      'pybind11 backtest harness keeps a negative result: mean reversion loses ~3.4 ticks/lot and the writeup attributes exactly why',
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
    slug: 'cortex-m-rtos',
    name: 'cortex-m-rtos',
    status: 'complete',
    tagline: 'Preemptive RTOS: 13-instruction context switch, O(1) scheduler, PI mutexes',
    description:
      'A preemptive RTOS kernel for ARM Cortex-M3 written from scratch in C and ARMv7-M assembly, running on QEMU with no hardware required. Hand-written PendSV/SVC context switch, an O(1) CLZ-bitmap scheduler with 32 priority levels, and priority-inheritance mutexes with transitive donation — demonstrated live with PI on vs off on real UART output.',
    stack: ['C', 'ARMv7-M ASM', 'Cortex-M3', 'QEMU', 'arm-none-eabi-gcc', 'Make'],
    metrics: [
      { label: 'Steady-state context switch (PendSV)', value: '13 instructions' },
      { label: 'Scheduler pick, any task count', value: 'O(1) via CLZ' },
      { label: 'Host unit checks + QEMU integration tests', value: '130 + 8' },
      { label: 'Inversion bound, PI on vs off', value: '0 vs 7 preemptions' },
    ],
    highlights: [
      'The 13-instruction switch is counted from actual disassembly by a script, so the number cannot drift from the code',
      'Priority inheritance with transitive donation across ownership chains, verified side-by-side against the same kernel built with PI off',
      'Two-layer test strategy split at the architecture boundary: portable modules unit-tested on host against a mock port, integration asserted on captured UART marker sequences',
      'Full bring-up owned end to end: startup code, linker script, UART driver, fabricated exception frames for first-task launch',
    ],
    category: 'embedded',
    githubUrl: 'https://github.com/SiddharthaG09/cortex-m-rtos',
    featured: true,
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
      { label: 'Sequential fill / scan throughput', value: '113K ops/s · 1.1M entries/s' },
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
    featured: true,
  },
  {
    slug: 'sidecache',
    name: 'sidecache',
    status: 'in-progress',
    tagline: 'Eight cache eviction policies from the papers, benchmarked head-to-head',
    description:
      'A cache eviction-policy laboratory in Rust: FIFO, LRU, CLOCK, LFU, SLRU, 2Q, ARC, and W-TinyLFU implemented from the original papers behind one Policy trait — W-TinyLFU assembled from a hand-built count-min sketch, doorkeeper Bloom filter, and segmented LRU. A deterministic replay driver sweeps every policy across seeded synthetic workloads and the five classic LIRS traces.',
    stack: ['Rust', 'proptest', 'matplotlib'],
    metrics: [
      { label: 'Eviction policies from the papers', value: '8' },
      { label: 'W-TinyLFU vs LRU on the gli trace', value: '33.1% vs 0.9%' },
      { label: 'Real trace requests replayed', value: '191,228' },
      { label: 'Tests passing', value: '80' },
    ],
    highlights: [
      'On an adversarial 5k-item loop, W-TinyLFU hits 37.6% while all seven other policies score exactly 0%',
      "ARC implemented from the paper, its invariants fuzzed with proptest against ghost-list bounds",
      'Count-min sketch with 4-bit saturating counters packed two per byte, Kirsch–Mitzenmacher hashing, periodic halving for aging',
    ],
    category: 'systems',
    githubUrl: null,
    featured: false,
  },
  {
    slug: 'gridlock',
    name: 'gridlock',
    status: 'in-progress',
    tagline: 'Min-cut VLSI placer: FM bisection cuts wirelength 7.9× vs random',
    description:
      'A standard-cell VLSI placer in C++20: parses ISCAS-85 netlists into a hypergraph, derives a row/site floorplan, and produces legal overlap-free placements via recursive min-cut bisection driven by a full Fiduccia–Mattheyses partitioner — gain buckets, cell locking, balance window, best-prefix rollback.',
    stack: ['C++20', 'CMake', 'GoogleTest'],
    metrics: [
      { label: 'ISCAS-85 circuits placed legally', value: '11/11' },
      { label: 'c7552 bisection + legalize (3,512 cells)', value: '~40 ms' },
      { label: 'HPWL vs random scatter', value: '7.9× better' },
      { label: 'Tests passing', value: '97/97' },
    ],
    highlights: [
      'Full FM implementation with doubly linked gain buckets — not a KL approximation',
      'Incremental HPWL evaluator property-tested against a scratch-recompute oracle; the property test caught a real stale-cache bug',
      'Legality proven in tests via per-site occupancy maps: zero overlaps, deterministic for a fixed seed',
    ],
    category: 'hardware',
    githubUrl: null,
    featured: false,
  },
  {
    slug: 'axi-dma-dv',
    name: 'axi-dma-dv',
    status: 'in-progress',
    tagline: 'Dual-clock DMA engine, verified block-by-block with cocotb golden models',
    description:
      'A two-channel, dual-clock DMA engine in SystemVerilog: an AXI4-Lite CSR block drives two copy engines across gray-pointer async FIFOs, sharing one burst memory port behind a round-robin arbiter. A shift-and-merge aligner handles arbitrary byte offsets; descriptor mode walks linked chains fetched over the same port it copies through.',
    stack: ['SystemVerilog', 'cocotb', 'Python', 'Verilator'],
    metrics: [
      { label: 'cocotb test cases passing', value: '39' },
      { label: 'Aligner golden-model checks', value: '192 + 150 random' },
      { label: 'Clock-ratio configs tested', value: 'same / fast / slow / odd' },
    ],
    highlights: [
      'CDC done properly: gray-coded async FIFOs with 2-flop synchronizers, tested at same, fast/slow, and odd clock ratios',
      'Hand-written reactive Python BFMs with randomized ready stalls and programmable error address ranges for fault injection',
      'Guard-byte checks prove unaligned writes never touch neighbouring memory',
    ],
    category: 'hardware',
    githubUrl: null,
    featured: false,
  },
  {
    slug: 'chipshop',
    name: 'chipshop',
    status: 'in-progress',
    tagline: 'Deterministic 8-bit circuit-puzzle engine with a property-tested simulator',
    description:
      'A Zachtronics-style circuit puzzle game built engine-first in TypeScript. Components compile into a flood-routed wire netlist with multi-driver short detection, then a double-buffered, unit-delay synchronous simulator streams 8-bit values deterministically. Solutions round-trip through a binary-gzip-base64url share code.',
    stack: ['TypeScript', 'Vite', 'Vitest', 'fast-check'],
    metrics: [
      { label: 'Tests across 16 suites', value: '149' },
      { label: 'Component kinds simulated', value: '16' },
      { label: 'fast-check property tests', value: '4' },
    ],
    highlights: [
      'Double-buffered tick semantics fixed a real value-teleportation bug and make the sim deterministic by construction',
      'fast-check properties: compile idempotence, tick-for-tick replay equality, snapshot-and-resume equivalence',
      'Share codes: frozen binary layout → gzip → hand-rolled base64url, small enough for a URL fragment',
    ],
    category: 'fullstack',
    githubUrl: null,
    featured: false,
  },
  {
    slug: 'neetcode-tracker',
    name: 'neetcode-tracker',
    status: 'complete',
    tagline: 'FSRS-4.5 spaced-repetition scheduler driving a practice tracker',
    description:
      'A full-stack practice tracker whose core is a from-scratch implementation of the FSRS-4.5 spaced-repetition algorithm — recall stability, post-lapse stability, and difficulty mean-reversion with the 19 published weights — as a pure typed Python module. FastAPI + JWT backend, strict-TypeScript React frontend with a hand-built SVG forecast chart and activity heatmap. Zero chart or UI libraries.',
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

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE } from '../lib/motion'

type TabId = 'bench' | 'lockstep' | 'uart' | 'cuda'

const tabs: { id: TabId; label: string }[] = [
  { id: 'bench', label: 'orderbook — bench' },
  { id: 'lockstep', label: 'rv32i — lockstep' },
  { id: 'uart', label: 'rtos — qemu' },
  { id: 'cuda', label: 'smolcuda — bench' },
]

/* Verbatim ladder-engine rows from orderbook-engine/BENCHMARKS.md. */
function BenchPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span> <span className="text-ink">./bench --book 100k --workload mixed</span>
      </p>
      <p className="mt-3 text-ink/55">op        count      p50      p99      p99.9</p>
      <p>
        add       1,047,539  <span className="text-copper"> 42 ns</span>   208 ns   1.5 µs
      </p>
      <p>
        cancel      734,937  <span className="text-copper">167 ns</span>   584 ns   5.1 µs
      </p>
      <p>
        ioc_take    314,676  <span className="text-copper">&lt;42 ns</span>   166 ns   1.0 µs
      </p>
      <p className="mt-3">
        AddCancel/100k: <span className="text-copper">37.8M ops/s</span>
        <span className="text-ink/55"> · std::map reference 12.8M — </span>
        <span className="text-mint">3.0× faster</span>
      </p>
      <p className="text-ink/55">2.1M samples · monotonic clock tick: 41 ns (Apple Silicon)</p>
    </>
  )
}

function LockstepPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span>{' '}
        <span className="text-ink">make random-pipeline SEED=0xC0FFEE N=100000</span>
      </p>
      <p className="mt-3 text-ink/55"># every retired instruction diffed against the golden-model ISS</p>
      <p>
        [lockstep] pipeline_core: <span className="text-copper">100,000</span> instructions retired
      </p>
      <p>
        [lockstep] mismatches: <span className="text-mint">0</span>
        <span className="text-ink/55"> (pc · instr · rd writeback · mem addr)</span>
      </p>
      <p>
        [rv32ui] <span className="text-mint">37/37 PASS</span>
        <span className="text-ink/55"> — add ✓ sub ✓ sll ✓ slt ✓ … jalr ✓</span>
      </p>
      <p className="mt-3 text-ink/55">CPI fib 1.37 · memcpy 1.49 · sieve 1.47 (single-cycle: 1.00)</p>
    </>
  )
}

function UartPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span> <span className="text-ink">make run APP=prio_inversion PI=on</span>
      </p>
      <p className="mt-3 text-ink/55"># captured UART, QEMU mps2-an385</p>
      <p>BOOT:prio_inversion PI=on</p>
      <p>L-lock</p>
      <p>MH-try</p>
      <p>L-unlock</p>
      <p>H-got</p>
      <p>
        MED_DURING_WAIT=<span className="text-mint">0</span>
      </p>
      <p>
        INV:<span className="text-mint">bounded</span>
        <span className="text-ink/55"> — with PI=off the same test prints MED_DURING_WAIT=7, unbounded</span>
      </p>
    </>
  )
}

/* Numbers from smolcuda/BENCHMARKS.md — reference path vs emulated kept distinct. */
function CudaPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span>{' '}
        <span className="text-ink">./build/smolcuda bench tokens</span>
      </p>
      <p className="mt-3 text-ink/55"># reference path (threaded C++), real SmolLM2-135M weights, M2 Pro</p>
      <p>
        prefill  <span className="text-copper">453.1 tok/s</span>   decode  <span className="text-copper">45.6 tok/s</span>
        <span className="text-ink/55">  (8 threads)</span>
      </p>
      <p>
        fused attention vs naive, emulated (seq=128): <span className="text-copper">4,058 ms</span>
        <span className="text-ink/55"> vs 14,293 ms — </span>
        <span className="text-mint">3.5× faster</span>
      </p>
      <p className="mt-3">
        parity: kernels ≡ C++ reference ≡ PyTorch golden logits <span className="text-mint">✓</span>
      </p>
      <p className="text-ink/55">greedy decode token-for-token identical on real weights</p>
    </>
  )
}

const panes: Record<TabId, () => React.ReactElement> = {
  bench: BenchPane,
  lockstep: LockstepPane,
  uart: UartPane,
  cuda: CudaPane,
}

/**
 * The hero's proof-of-work: a terminal showing real committed output from
 * three of the repos, framed by the rotating copper conic border.
 */
export function Terminal() {
  const [active, setActive] = useState<TabId>('bench')
  const Pane = panes[active]

  return (
    <div className="rotating-border rounded-[20px] p-[2px]">
      <div className="overflow-hidden rounded-[18px] border border-line bg-code">
        <div
          role="tablist"
          aria-label="Project demo terminals"
          className="flex items-center gap-1 overflow-x-auto border-b border-line bg-bg px-4 py-3"
        >
          <div className="mr-3 flex shrink-0 gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
          </div>
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls="terminal-panel"
              onClick={() => setActive(t.id)}
              className={`shrink-0 rounded-md px-3 py-1 font-mono text-[12px] transition-colors duration-300 ${
                active === t.id ? 'bg-line text-ink' : 'text-ink/50 hover:text-ink/80'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative">
          <div
            role="tabpanel"
            id="terminal-panel"
            aria-labelledby={`tab-${active}`}
            className="min-h-[264px] overflow-x-auto p-5 font-mono text-[12px] leading-[1.7] text-ink/80 sm:p-6 sm:text-[13px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="whitespace-pre"
              >
                <Pane />
                <p className="mt-3">
                  <span className="text-mint">❯</span> <span className="cursor-blink text-ink">▍</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          {/* right-edge fade signals horizontally clipped output on phones */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-code to-transparent sm:hidden"
          />
        </div>
      </div>
    </div>
  )
}

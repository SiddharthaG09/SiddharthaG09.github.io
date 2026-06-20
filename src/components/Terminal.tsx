import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE } from '../lib/motion'

type TabId = 'bench' | 'lockstep' | 'uart'

const tabs: { id: TabId; label: string }[] = [
  { id: 'bench', label: 'orderbook — bench' },
  { id: 'lockstep', label: 'rv32i — lockstep' },
  { id: 'uart', label: 'rtos — qemu' },
]

/* Real output shapes from the repos' committed benchmark/test docs. */
function BenchPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span> <span className="text-ink">./bench --book 100k --workload mixed</span>
      </p>
      <p className="mt-3 text-ink/40">op        count      p50      p99      p99.9</p>
      <p>
        add       1,047,539  <span className="text-copper">125 ns</span>   333 ns   4.1 µs
      </p>
      <p>
        cancel      734,937  <span className="text-copper">292 ns</span>   833 ns   5.4 µs
      </p>
      <p>
        ioc_take    314,676  <span className="text-copper"> 41 ns</span>   250 ns   1.2 µs
      </p>
      <p className="mt-3">
        AddCancel/100k: <span className="text-copper">37.8M ops/s</span>
        <span className="text-ink/40"> · std::map reference 12.8M — </span>
        <span className="text-mint">3.0× faster</span>
      </p>
      <p className="text-ink/40">2.1M samples · monotonic clock tick: 41 ns (Apple Silicon)</p>
    </>
  )
}

function LockstepPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span> <span className="text-ink">make random SEED=0xC0FFEE N=100000</span>
      </p>
      <p className="mt-3 text-ink/40"># every retired instruction diffed against the golden-model ISS</p>
      <p>
        [lockstep] pipeline_core: <span className="text-copper">100,000</span> instructions retired
      </p>
      <p>
        [lockstep] mismatches: <span className="text-mint">0</span>
        <span className="text-ink/40"> (pc · instr · rd writeback · mem addr)</span>
      </p>
      <p>
        [rv32ui] <span className="text-mint">37/37 PASS</span>
        <span className="text-ink/40"> — add ✓ sub ✓ sll ✓ slt ✓ … jalr ✓</span>
      </p>
      <p className="mt-3 text-ink/40">CPI fib 1.37 · memcpy 1.49 · sieve 1.47 (single-cycle: 1.00)</p>
    </>
  )
}

function UartPane() {
  return (
    <>
      <p>
        <span className="text-mint">❯</span> <span className="text-ink">make run APP=prio_inversion PI=on</span>
      </p>
      <p className="mt-3 text-ink/40"># captured UART, QEMU mps2-an385</p>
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
        <span className="text-ink/40"> — with PI=off the same test prints MED_DURING_WAIT=7, unbounded</span>
      </p>
    </>
  )
}

const panes: Record<TabId, () => React.ReactElement> = {
  bench: BenchPane,
  lockstep: LockstepPane,
  uart: UartPane,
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
        <div className="flex items-center gap-1 overflow-x-auto border-b border-line bg-bg px-4 py-3">
          <div className="mr-3 flex shrink-0 gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
          </div>
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`shrink-0 rounded-md px-3 py-1 font-mono text-[12px] transition-colors duration-300 ${
                active === t.id ? 'bg-line text-ink' : 'text-ink/40 hover:text-ink/70'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="min-h-[264px] overflow-x-auto p-6 font-mono text-[13px] leading-[1.7] text-ink/80">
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
      </div>
    </div>
  )
}

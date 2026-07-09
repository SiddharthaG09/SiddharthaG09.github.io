import { useState } from 'react'
import { Reveal } from '../lib/motion'

interface Item {
  text: string
  from: string
}

const columns: { duration: string; items: Item[] }[] = [
  {
    duration: '38s',
    items: [
      { text: 'Gray-coded async FIFOs, 2-flop sync', from: 'axi-dma-dv' },
      { text: 'CDC proved by k-induction, depth 12', from: 'axi-dma-dv' },
      { text: '51-mutant campaign scoring the bench itself', from: 'axi-dma-dv' },
      { text: 'Formal CSR decode counterexample in <1 s', from: 'axi-dma-dv' },
      { text: 'EX/MEM forwarding, closer-stage priority', from: 'rv32i-core' },
      { text: 'Constrained-random instruction streams', from: 'rv32i-core' },
      { text: 'Load-use stalls with bubble injection', from: 'rv32i-core' },
      { text: 'Lockstep diff vs golden-model ISS', from: 'rv32i-core' },
      { text: 'yosys synthesis, 80-level critical path', from: 'rv32i-core' },
    ],
  },
  {
    duration: '30s',
    items: [
      { text: 'PendSV context switch in 13 instructions', from: 'cortex-m-rtos' },
      { text: 'CLZ-bitmap scheduler, O(1) pick', from: 'cortex-m-rtos' },
      { text: 'Transitive priority donation, 8 hops', from: 'cortex-m-rtos' },
      { text: 'Torn-tail WAL recovery', from: 'lsm-kv' },
      { text: 'Byte-boundary fault injection', from: 'lsm-kv' },
      { text: 'Atomic MANIFEST write-then-rename', from: 'lsm-kv' },
      { text: 'Slab pool, 40 bytes per order', from: 'orderbook-engine' },
      { text: 'Occupancy-bitmap best-price scan', from: 'orderbook-engine' },
      { text: 'Differential replay, 115k ops vs std::map', from: 'orderbook-engine' },
    ],
  },
  {
    duration: '34s',
    items: [
      { text: 'Online-softmax fused flash attention', from: 'smolcuda' },
      { text: 'One OS thread per CUDA thread, real barriers', from: 'smolcuda' },
      { text: 'vLLM-style paged KV cache, freelist pages', from: 'smolcuda' },
      { text: 'Logit-lens hooks on every decoder layer', from: 'logitscope' },
      { text: 'f16+gzip binary wire protocol, 5.2× smaller', from: 'logitscope' },
      { text: 'PathFinder negotiation, overflow 20 → 0', from: 'gridlock' },
      { text: 'FM gain buckets with best-prefix rollback', from: 'gridlock' },
      { text: 'Double-buffered tick semantics', from: 'chipshop' },
      { text: 'FSRS-4.5 update equations, 19 weights', from: 'neetcode-tracker' },
    ],
  },
]

function MarqueeColumn({ duration, items }: { duration: string; items: Item[] }) {
  // content rendered twice for a seamless -50% translateY loop; the gap is
  // li padding (not margin — a trailing margin doesn't count toward
  // scrollHeight, which would leave the loop one gap short and cause a snap)
  const doubled = [...items, ...items]
  return (
    <div className="marquee-mask h-[440px] overflow-hidden">
      <ul className="marquee-col" style={{ '--marquee-duration': duration } as React.CSSProperties}>
        {doubled.map((item, i) => (
          <li key={`${item.text}-${i}`} aria-hidden={i >= items.length} className="pb-3">
            <div className="rounded-xl border border-line bg-bg px-5 py-4">
              <p className="font-mono text-[13px] leading-snug text-ink/80">{item.text}</p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">{item.from}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Triage's threat-roulette, recast as the technical vocabulary of the repos. */
export function MarqueeBand() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="bg-bg2 py-24" aria-label="Technical building blocks">
      <div className="container-max">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="eyebrow">Under the hood</p>
              <h2 className="mt-4 text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
                Built from
                <br />
                first principles.
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-ink/55">
                No frameworks doing the interesting part. These are the mechanisms inside the ten
                systems on this page — each one written from the paper, the spec, or the ISA manual.
              </p>
              <button
                type="button"
                aria-pressed={paused}
                onClick={() => setPaused((p) => !p)}
                className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50 transition-colors duration-300 hover:text-ink"
              >
                {paused ? '▶ resume scroll' : '❚❚ pause scroll'}
              </button>
            </Reveal>
          </div>
          <div
            className="marquee-hover-pause grid grid-cols-2 gap-3 md:grid-cols-3"
            style={{ '--marquee-play': paused ? 'paused' : 'running' } as React.CSSProperties}
          >
            {columns.map((col, i) => (
              <div key={col.duration} className={i === 2 ? 'hidden md:block' : ''}>
                <MarqueeColumn duration={col.duration} items={col.items} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import { EASE, Reveal } from '../lib/motion'

interface Bar {
  name: string
  display: string
  /** Bar height as a fraction of the chart, already normalized. */
  fraction: number
  winner?: boolean
}

interface Chart {
  title: string
  unit: string
  bars: Bar[]
  caption: string
  /** Small mint note rendered under the winner's name. */
  winnerNote?: string
}

const charts: Chart[] = [
  {
    title: 'Order book throughput',
    unit: 'M ops/s — AddCancel, 100k-order warm book',
    bars: [
      { name: 'price ladder', display: '37.8', fraction: 1, winner: true },
      { name: 'std::map ref', display: '12.8', fraction: 12.8 / 37.8 },
    ],
    caption: 'Google Benchmark, 2.1M samples, Apple Silicon — orderbook-engine/BENCHMARKS.md',
    winnerNote: '3.0× faster',
  },
  {
    title: 'History scrub-back latency',
    unit: 'ms — activation LRU hit vs full recompute',
    bars: [
      { name: 'recompute', display: '467.8', fraction: 1 },
      { name: 'LRU hit', display: '1.3', fraction: 1.3 / 467.8, winner: true },
    ],
    caption: 'Measured through the real WebSocket + ASGI stack — logitscope/docs/PERF.md',
    winnerNote: '354× faster',
  },
  {
    title: 'Priority inversion bound',
    unit: 'MED preemptions while HIGH waits on the mutex',
    bars: [
      { name: 'PI off', display: '7', fraction: 1 },
      { name: 'PI on', display: '0', fraction: 0, winner: true },
    ],
    caption: 'Captured UART markers, QEMU mps2-an385 — cortex-m-rtos',
    winnerNote: 'bounded',
  },
]

const WIN_GRADIENT = 'linear-gradient(180deg, #efd3ba 0%, #dfa684 32%, #c9a37e 100%)'

function BarChart({ chart }: { chart: Chart }) {
  const reduced = useReducedMotion()
  return (
    <div className="relative flex h-full flex-col rounded-xl border border-line bg-bg p-6">
      <h3 className="font-mono text-[13px] text-ink">{chart.title}</h3>
      <p className="mt-1 font-mono text-[11px] leading-relaxed text-ink/55">{chart.unit}</p>

      <div className="relative mt-8 flex h-48 items-end justify-center gap-10">
        {/* pulsing copper radial behind the winner */}
        <div
          aria-hidden
          className="chart-glow pointer-events-none absolute bottom-4 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full blur-[70px]"
          style={{ background: 'rgba(223,166,132,0.28)' }}
        />
        {chart.bars.map((bar, i) => {
          const heightPct = Math.max(bar.fraction * 100, 2.5)
          const barStyle = bar.winner
            ? {
                background: WIN_GRADIENT,
                boxShadow: '0 0 20px #dfa6844d, 0 0 8px #dfa68433',
              }
            : { background: '#f5f4f025' }
          return (
            <div key={bar.name} className="relative flex h-full w-20 flex-col items-center justify-end">
              <p
                className={`mb-2 font-mono text-[15px] ${bar.winner ? 'text-copper-light' : 'text-ink/60'}`}
              >
                {bar.display}
              </p>
              {reduced ? (
                <div className="w-full rounded-t-md" style={{ height: `${heightPct}%`, ...barStyle }} />
              ) : (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${heightPct}%` }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 1.05, delay: 0.08 * i, ease: EASE }}
                  className="w-full rounded-t-md"
                  style={barStyle}
                />
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-start justify-center gap-10">
        {chart.bars.map((bar) => (
          <p key={bar.name} className="w-20 text-center font-mono text-[11px] text-ink/50">
            {bar.name}
            {bar.winner && chart.winnerNote && <span className="block text-mint">{chart.winnerNote}</span>}
          </p>
        ))}
      </div>

      <p className="mt-6 border-t border-line pt-4 font-mono text-[10px] leading-relaxed text-ink/50">
        {chart.caption}
      </p>
    </div>
  )
}

export function Benchmarks() {
  return (
    <section id="benchmarks" className="scroll-mt-24 bg-bg2 py-32">
      <div className="container-max">
        <Reveal>
          <p className="eyebrow">Numbers, measured</p>
          <h2 className="mt-4 max-w-2xl text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
            Benchmarked against real baselines.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.6] text-ink/55">
            Every chart below reproduces from a committed script in its repo — same seeds, same
            workloads, same honest caveats.
          </p>
        </Reveal>
        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {charts.map((c, i) => (
            <Reveal key={c.title} delay={0.08 * i} className="h-full">
              <BarChart chart={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

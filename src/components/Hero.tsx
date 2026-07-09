import { Reveal } from '../lib/motion'
import { profile } from '../data/profile'
import { Terminal } from './Terminal'

const stats = [
  { value: '10', label: 'systems built' },
  { value: '550+', label: 'commits' },
  { value: '1,650+', label: 'automated tests' },
  { value: '00', label: 'tutorials followed' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-20 lg:pt-48">
      {/* ambient copper glow, top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[640px] rounded-full blur-[140px]"
        style={{ background: 'rgba(223,166,132,0.05)' }}
      />
      <div className="container-max relative">
        <Reveal>
          <p className="eyebrow flex items-center gap-2.5">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-mint" aria-hidden />
            Post-Silicon Validation &amp; Analog — EnCharge AI
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.08} className="max-w-3xl">
            <h1 className="text-[40px] leading-[1.04] tracking-[-0.03em] lg:text-[64px]">
              I build systems
              <br />
              close to the silicon.
            </h1>
          </Reveal>
          <Reveal delay={0.16} className="shrink-0">
            <div className="flex items-center gap-3 pb-2">
              <a href="#work" className="btn-solid">
                View the work
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
                GitHub ↗
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-[17px] leading-[1.6] text-ink/60">
            ECE at UT Austin. By day I help bring up first silicon on an analog in-memory-compute
            chip; on my own time I build what's underneath everything else — an order book measured
            in nanoseconds, a pipelined CPU verified in lockstep against its own golden model,
            CUDA-style LLM kernels on an emulator I built to run them. Every number on this page
            comes from a committed benchmark or test.
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-mono text-[13px] text-ink/50">
                  <span className="text-copper">{s.value}</span> {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.36} y={28}>
          <div className="mx-auto mt-16 max-w-[860px]">
            <Terminal />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

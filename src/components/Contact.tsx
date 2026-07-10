import { Reveal } from '../lib/motion'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-bg py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
        style={{ background: 'rgba(223,166,132,0.06)' }}
      />
      <div className="container-max relative text-center">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-[36px] leading-[1.08] tracking-[-0.025em] lg:text-[52px]">
            Building something close to the metal?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.6] text-ink/55">
            I'm open to internships and hard problems in systems software, silicon validation, and
            performance engineering. I would love to connect, so please feel free to reach out at
            my school email. The worst case is a fast reply.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-solid">
              Say hello
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
              GitHub ↗
            </a>
          </div>
          <p className="mt-8 font-mono text-[13px] text-ink/60">{profile.email}</p>
        </Reveal>
      </div>
    </section>
  )
}

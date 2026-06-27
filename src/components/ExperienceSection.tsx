import { Reveal } from '../lib/motion'
import { experience } from '../data/experience'
import { skillGroups } from '../data/skills'

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 bg-bg2 py-32">
      <div className="container-max">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="eyebrow">Experience</p>
              <h2 className="mt-4 text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
                Where I've shipped.
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-ink/55">
                Two years across design verification and post-silicon validation on a real
                tape-out, after a first internship in applied NLP.
              </p>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost mt-8">
                Full resume ↗
              </a>
            </Reveal>
          </div>

          <div className="space-y-16">
            {experience.map((company) => (
              <Reveal key={company.company}>
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[20px] tracking-tight text-ink">{company.company}</h3>
                    <p className="font-mono text-[12px] text-ink/55">{company.location}</p>
                  </div>
                  {company.summary && (
                    <p className="mt-2 max-w-xl text-[14px] leading-[1.6] text-ink/50">{company.summary}</p>
                  )}
                  <div className="mt-8 space-y-10 border-l border-ink/10 pl-6 lg:pl-8">
                    {company.roles.map((role) => (
                      <div key={role.title} className="relative">
                        <span
                          aria-hidden
                          className="absolute -left-[27px] top-2 h-1.5 w-1.5 rounded-full bg-copper lg:-left-[35px]"
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-[16px] text-ink/90">{role.title}</h4>
                          <p className="font-mono text-[12px] text-copper/90">{role.period}</p>
                        </div>
                        <ul className="mt-3 space-y-2.5">
                          {role.bullets.map((b) => (
                            <li key={b} className="flex gap-3 text-[14px] leading-[1.6] text-ink/60">
                              <span className="mt-px shrink-0 text-ink/25" aria-hidden>
                                —
                              </span>
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2 pl-6 lg:pl-8">
                    {company.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink/55"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal>
              <div className="rounded-xl border border-line bg-bg p-6">
                <p className="eyebrow">Toolbox</p>
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  {skillGroups.map((g) => (
                    <div key={g.label}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/55">{g.label}</p>
                      <p className="mt-2 text-[13px] leading-[1.8] text-ink/65">{g.skills.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

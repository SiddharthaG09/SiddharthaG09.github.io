import { Reveal } from '../lib/motion'
import { awards } from '../data/experience'
import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-bg py-32">
      <div className="container-max">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">About</p>
              <h2 className="mt-4 text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
                Hi — I'm Sid.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-7 space-y-5 text-[15px] leading-[1.7] text-ink/60">
                <p>
                  I'm an electrical and computer engineering student at UT Austin who got pulled
                  into the space between hardware and software and never left. At EnCharge AI I
                  work on post-silicon validation for an analog in-memory-compute chip — the kind
                  of work where a wrong register write costs you an afternoon at the lab bench, so
                  you learn to verify everything twice.
                </p>
                <p>
                  The projects on this page share one rule: no tutorials, and no unmeasured claims.
                  If a README says a number, a committed benchmark or test produced it. I like
                  priority-inversion bugs, flash-attention tiling tricks, and the moment a CPU
                  finally passes its lockstep diff after a week of red.
                </p>
                <p>
                  Before UT: three state-championship software builds with the Technology Student
                  Association — one placed 9th nationally — and a state-winning RC car that taught
                  me performance tuning is mostly measurement too.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-line bg-bg2 p-6">
                <p className="eyebrow">Education</p>
                <h3 className="mt-4 text-[17px] text-ink">{profile.education.school}</h3>
                <p className="mt-1 text-[14px] text-ink/60">
                  {profile.education.degree} · {profile.education.college}
                </p>
                <div className="mt-4 flex gap-8 font-mono text-[13px] text-ink/50">
                  <p>
                    <span className="text-copper">{profile.education.graduation}</span> expected
                  </p>
                  <p>
                    <span className="text-copper">{profile.education.gpa}</span> GPA
                  </p>
                </div>
              </div>
            </Reveal>
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={0.14 + i * 0.06}>
                <div className="rounded-xl border border-line bg-bg2 p-6 transition-colors duration-300 hover:border-ink/15">
                  <h3 className="text-[15px] text-ink/90">{a.title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-ink/50">{a.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

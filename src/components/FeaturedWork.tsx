import { Reveal } from '../lib/motion'
import { featuredProjects } from '../data/projects'
import type { Project } from '../data/types'

const categoryLabel: Record<Project['category'], string> = {
  systems: 'Systems',
  hardware: 'Hardware / RTL',
  embedded: 'Embedded',
  fullstack: 'Full-stack',
  tools: 'Tools',
}

function MetricPanel({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-1 gap-3 min-[440px]:grid-cols-2">
      {project.metrics.map((m, i) => (
        <Reveal key={m.label} delay={0.07 * i} y={16}>
          <div className="h-full rounded-xl border border-line bg-bg2 p-5 transition-colors duration-300 hover:border-ink/15">
            <p
              className="break-words bg-gradient-to-b from-copper-light via-copper to-copper-dark bg-clip-text font-mono text-[17px] leading-tight tracking-tight text-transparent sm:text-[20px] lg:text-[22px]"
            >
              {m.value}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-ink/55">
              {m.label}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function FeaturedPanel({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? 'lg:order-2' : ''}>
        <Reveal>
          <p className="eyebrow">
            {String(index + 1).padStart(2, '0')} · {categoryLabel[project.category]}
          </p>
          <h3 className="mt-4 font-mono text-[24px] tracking-tight lg:text-[28px]">{project.name}</h3>
          <p className="mt-3 text-[18px] leading-snug text-ink/90 lg:text-[20px]">{project.tagline}</p>
          <p className="mt-4 text-[15px] leading-[1.65] text-ink/55">{project.description}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-6 space-y-2.5">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-3 text-[14px] leading-[1.6] text-ink/65">
                <span className="mt-px shrink-0 text-ink/25" aria-hidden>
                  ›
                </span>
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink/55"
              >
                {s}
              </span>
            ))}
          </div>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost mt-8 !px-5 !py-2 !text-[14px]"
            >
              View source ↗
            </a>
          )}
        </Reveal>
      </div>
      <div className={flip ? 'lg:order-1' : ''}>
        <MetricPanel project={project} />
      </div>
    </article>
  )
}

export function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-24 bg-bg py-32">
      <div className="container-max">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="mt-4 max-w-2xl text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
            Five systems, built to be measured.
          </h2>
        </Reveal>
        <div className="mt-20 space-y-28 lg:space-y-36">
          {featuredProjects.map((p, i) => (
            <FeaturedPanel key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

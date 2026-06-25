import { Reveal } from '../lib/motion'
import { gridProjects } from '../data/projects'
import type { Project } from '../data/types'

function StatusBadge({ status }: { status: Project['status'] }) {
  const shipped = status === 'complete'
  return (
    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${shipped ? 'bg-mint' : 'pulse-dot bg-amber'}`}
        aria-hidden
      />
      <span className={shipped ? 'text-mint/90' : 'text-amber/90'}>
        {shipped ? 'Shipped' : 'In progress'}
      </span>
    </p>
  )
}

function Card({ project }: { project: Project }) {
  const body = (
    <div className="flex h-full min-h-[250px] flex-col justify-between rounded-xl border border-line bg-bg p-6 transition-colors duration-300 group-hover:border-ink/15 group-hover:bg-[#111111]">
      <div>
        <div className="flex items-center justify-between">
          <StatusBadge status={project.status} />
          {project.githubUrl && (
            <span
              aria-hidden
              className="text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            >
              ↗
            </span>
          )}
        </div>
        <h3 className="mt-4 font-mono text-[16px] text-ink">{project.name}</h3>
        <p className="mt-2 text-[14px] leading-[1.55] text-ink/55">{project.tagline}</p>
      </div>
      <div className="mt-6">
        <div className="space-y-1">
          {project.metrics.slice(0, 2).map((m) => (
            <p key={m.label} className="truncate font-mono text-[12px] text-ink/45">
              <span className="text-copper">{m.value}</span> — {m.label.toLowerCase()}
            </p>
          ))}
        </div>
        <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-ink/35">
          {project.stack.slice(0, 4).join(' · ')}
        </p>
      </div>
    </div>
  )

  if (project.githubUrl) {
    return (
      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="group block h-full">
        {body}
      </a>
    )
  }
  return <div className="group h-full">{body}</div>
}

export function ProjectGrid() {
  return (
    <section className="bg-bg py-32">
      <div className="container-max">
        <Reveal>
          <p className="eyebrow">Also in the lab</p>
          <h2 className="mt-4 text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
            More systems, still moving.
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {gridProjects.map((p, i) => (
            <Reveal key={p.slug} delay={0.06 * i} className="h-full">
              <Card project={p} />
            </Reveal>
          ))}
          <Reveal delay={0.06 * gridProjects.length} className="h-full">
            <div className="flex h-full min-h-[250px] flex-col justify-center rounded-xl border border-dashed border-ink/15 p-6">
              <p className="font-mono text-[13px] text-ink/40">
                <span className="text-mint">❯</span> git init next-system
                <span className="cursor-blink text-ink/60">▍</span>
              </p>
              <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink/30">
                This portfolio is a working directory, not an archive. New repos land here as they
                clear the bar: a real technical core, real tests, real numbers.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

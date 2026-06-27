import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg py-10">
      <div className="container-max flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-[12px] text-ink/60">
          © 2026 {profile.name} — designed &amp; built from scratch
        </p>
        <div className="flex items-center gap-6 font-mono text-[12px]">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-ink/60 transition-colors duration-300 hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-ink/60 transition-colors duration-300 hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-ink/60 transition-colors duration-300 hover:text-ink"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}

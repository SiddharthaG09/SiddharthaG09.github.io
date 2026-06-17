export type ProjectCategory = 'systems' | 'hardware' | 'embedded' | 'fullstack' | 'tools'

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  slug: string
  name: string
  status: 'complete' | 'in-progress'
  tagline: string
  description: string
  stack: string[]
  metrics: ProjectMetric[]
  highlights: string[]
  category: ProjectCategory
  githubUrl: string | null
  featured: boolean
}

export interface ExperienceRole {
  title: string
  period: string
  bullets: string[]
}

export interface Experience {
  company: string
  location: string
  url?: string
  summary?: string
  roles: ExperienceRole[]
  stack: string[]
}

export interface SkillGroup {
  label: string
  skills: string[]
}

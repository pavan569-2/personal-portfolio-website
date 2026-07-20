export type Project = {
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
}

export type PortfolioData = {
  name: string
  title: string
  bio: string
  email: string
  skills: string[]
  projects: Project[]
  social: { label: string; url: string }[]
}

export const portfolio: PortfolioData = {
  name: 'Your Name',
  title: 'Your Title',
  bio: 'A short bio about yourself.',
  email: 'you@example.com',
  skills: [],
  projects: [],
  social: [],
}

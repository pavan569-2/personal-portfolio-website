import type { Project } from '../../data/portfolio'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return <article>{project.title}</article>
}

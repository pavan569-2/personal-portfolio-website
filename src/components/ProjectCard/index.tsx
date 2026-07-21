import type { Project } from '../../data/portfolio'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border border-gray-200 rounded p-4 bg-white">
      <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
      <ul className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="flex gap-4 text-sm">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Live
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Repository
          </a>
        )}
      </div>
    </article>
  )
}

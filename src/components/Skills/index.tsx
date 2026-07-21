import type { SkillCategory } from '../../data/portfolio'

type SkillsProps = {
  skills: SkillCategory[]
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="border border-gray-200 rounded p-4">
              <h3 className="font-semibold text-gray-800 mb-3">{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

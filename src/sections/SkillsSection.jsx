
import {
  Code2,
  Monitor,
  Server,
  Brain,
  Database,
  Wrench,
} from 'lucide-react'

function SkillsSection() {
  const skillCategories = [
    {
      icon: Monitor,
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    },
    {
      icon: Server,
      title: 'Backend Development',
      skills: ['Python', 'FastAPI', 'REST APIs'],
    },
    {
      icon: Database,
      title: 'Database',
      skills: ['MongoDB', 'MySQL'],
    },
    {
      icon: Brain,
      title: 'Machine Learning',
      skills: ['TensorFlow', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    },
    {
      icon: Code2,
      title: 'Programming',
      skills: ['Python', 'JavaScript', 'C'],
    },
    {
      icon: Wrench,
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-wider mb-3">
            MY EXPERTISE
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Technical <span className="text-blue-600">Skills</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Technologies and tools I have been learning and working with
            through my development journey.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon

            return (
              <div
                key={category.title}
                className="p-7 rounded-2xl border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <Icon size={25} className="text-blue-600" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default SkillsSection
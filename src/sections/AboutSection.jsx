
import { Code2, Brain, Lightbulb } from 'lucide-react'

function AboutSection() {
  const highlights = [
    {
      icon: Code2,
      title: 'Web Development',
      description:
        'Building responsive and user-friendly applications using modern web technologies.',
    },
    {
      icon: Brain,
      title: 'Machine Learning',
      description:
        'Exploring computer vision and deep learning through practical projects.',
    },
    {
      icon: Lightbulb,
      title: 'Continuous Learning',
      description:
        'Improving my problem-solving skills and exploring new technologies.',
    },
  ]

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-wider mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            About <span className="text-blue-600">Me</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            A little introduction about my interests, journey, and passion
            for technology.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Introduction */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-5">
              Passionate About Building and Learning
            </h3>

            <p className="text-gray-600 leading-relaxed mb-5">
              I'm an aspiring software developer interested in creating
              meaningful applications and solving real-world problems
              through technology.
            </p>

            <p className="text-gray-600 leading-relaxed mb-5">
              My interests include frontend development, backend systems,
              computer vision, and machine learning. I enjoy understanding
              how technologies work and applying them through hands-on projects.
            </p>

            <p className="text-gray-600 leading-relaxed">
              I'm continuously learning, experimenting, and working to
              strengthen my development skills.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 gap-5">
            {highlights.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="flex gap-5 bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Icon size={24} className="text-blue-600" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h4>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default AboutSection

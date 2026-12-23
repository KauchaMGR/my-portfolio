
import { GraduationCap, CalendarDays, MapPin } from 'lucide-react'

function EducationSection() {
  const education = [
    {
      degree: 'Bachelor of Engineering in Information Technology',
      institution: 'Pokhara University',
      period: 'Currently Studying',
      location: 'Nepal',
      description:
        'Studying information technology with interests in software development, artificial intelligence, computer vision, and emerging technologies.',
      status: 'Ongoing',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-wider mb-3">
            MY ACADEMIC JOURNEY
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            My <span className="text-blue-600">Education</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            My educational background and academic journey in technology.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">

          {/* Timeline Line */}
          <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-blue-100" />

          {education.map((item) => (
            <div key={item.degree} className="relative pl-16 pb-8">

              {/* Timeline Icon */}
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center ring-8 ring-blue-50">
                <GraduationCap size={20} className="text-white" />
              </div>

              {/* Education Card */}
              <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300">

                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-2 rounded-full">
                    {item.status}
                  </span>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={16} />
                    {item.period}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.degree}
                </h3>

                <p className="text-blue-600 font-medium mb-3">
                  {item.institution}
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <MapPin size={16} />
                  {item.location}
                </div>

                <p className="text-gray-600 leading-relaxed text-sm">
                  {item.description}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default EducationSection

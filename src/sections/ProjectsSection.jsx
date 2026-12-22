
import {  ExternalLink } from 'lucide-react'
import { FaGithub } from "react-icons/fa";

function ProjectsSection() {
  const projects = [
    {
      title: 'Smart Attendance System',
      category: 'Web Development / Computer Vision',
      description:
        'A face recognition-based attendance system using YuNet and SFace for face detection and recognition, with a FastAPI backend and MongoDB database.',
      technologies: ['React', 'FastAPI', 'MongoDB', 'OpenCV'],
      github: '',
      status: 'Completed',
    },
    {
      title: 'Facial Emotion Detection',
      category: 'Machine Learning / Computer Vision',
      description:
        'A facial emotion recognition project that uses face landmarks and deep learning to classify facial expressions into different emotion categories.',
      technologies: ['Python', 'TensorFlow', 'MediaPipe', 'OpenCV'],
      github: '',
      status: 'In Progress',
    },
    {
      title: 'Smart Patient Monitoring',
      category: 'Internet of Things',
      description:
        'An IoT-based patient monitoring concept designed to collect vital health information using sensors and display the information through a monitoring dashboard.',
      technologies: ['ESP32', 'IoT', 'Sensors', 'React'],
      github: '',
      status: 'Academic Project',
    },
  ]

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-wider mb-3">
            MY RECENT WORK
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Featured <span className="text-blue-600">Projects</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Some of the projects I've worked on while exploring software
            development, machine learning, and emerging technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Project Visual */}
              <div className="h-48 bg-blue-50 flex items-center justify-center">
                <span className="text-5xl font-bold text-blue-200">
                  {project.title.charAt(0)}
                </span>
              </div>

              {/* Project Information */}
              <div className="p-6">
                <p className="text-xs text-blue-600 font-semibold mb-3">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="text-xs px-3 py-2 bg-gray-100 text-gray-600 rounded-lg"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Status and Links */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-xs font-medium text-gray-500">
                    {project.status}
                  </span>

                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="text-gray-500 hover:text-blue-600"
                      >
                        <FaGithub size={20} />
                      </a>
                    )}

                    <button
                      type="button"
                      aria-label={`More about ${project.title}`}
                      className="text-gray-500 hover:text-blue-600"
                    >
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default ProjectsSection

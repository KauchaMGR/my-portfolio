
import {
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from "react-icons/fa";

function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'kauchadipeen@example.com',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Nepal',
    },
  ]

  function handleSubmit(event) {
    event.preventDefault()

    alert('Thank you! Your message form was submitted.')
  }

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-wider mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Let's Work <span className="text-blue-600">Together</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Have a project idea, opportunity, or just want to connect?
            I'd love to hear from you.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Let's Talk
            </h3>

            <p className="text-gray-500 leading-relaxed mb-8">
              I'm always interested in discussing new projects,
              learning opportunities, and collaborations.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon

                return (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                      <Icon size={22} className="text-blue-600" />
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        {item.title}
                      </p>

                      <p className="font-medium text-gray-900">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <p className="font-semibold text-gray-900 mb-4">
                Connect with me
              </p>

              <div className="flex gap-4">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-600 transition-all"
                >
                  <FaGithub size={21} />
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-600 transition-all"
                >
                  <FaLinkedin size={21} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm"
          >
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name
              </label>

              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>

              <input
                type="text"
                required
                placeholder="Enter subject"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>

              <textarea
                required
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors duration-300"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}

export default ContactSection

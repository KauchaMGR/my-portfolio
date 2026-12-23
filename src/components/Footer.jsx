
import { Link } from 'react-router'
import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="bg-white border-t border-gray-100">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Footer */}
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="text-2xl font-bold text-gray-900">
              Dipeen<span className="text-blue-600">.</span>
            </Link>

            <p className="text-gray-500 text-sm leading-relaxed mt-4">
              Aspiring software developer passionate about building
              applications and exploring new technologies.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-gray-500 hover:text-blue-600 transition-colors"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-gray-500 hover:text-blue-600 transition-colors"
              >
                <FaLinkedin size={21} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-10 gap-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500">
            © {currentYear} Dipeen. All rights reserved.
          </p>

          <a
            href="#"
            onClick={(event) => {
              event.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors"
          >
            Back to top
            <ArrowUp size={16} />
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
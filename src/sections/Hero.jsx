
import { Link } from 'react-router'
import { ArrowUpRight, Download, Code2 } from "lucide-react";

// 2. Social & Brand Logos -> Import from react-icons/fa
import { FaGithub, FaLinkedin } from "react-icons/fa";


function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-blue-600 font-semibold tracking-wide mb-4">
            HELLO, I'M
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Dipeen
            <span className="text-blue-600"> Kaucha Magar</span>
          </h1>

          <h2 className="text-xl sm:text-2xl text-gray-600 font-medium mt-5">
            Aspiring Software Developer
          </h2>

          <p className="text-gray-500 leading-relaxed mt-6 max-w-lg">
            I'm a developer passionate about building modern web applications
            and exploring technologies like React, Python, and Machine Learning.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/projects"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300"
            >
              View My Work
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="#"
              className="flex items-center gap-2 border border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-6 py-3 rounded-full font-medium transition-all duration-300"
            >
              Download CV
              <Download size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 mt-10">
            <span className="text-sm text-gray-500">Find me on</span>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
             <FaGithub size={24} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>

        {/* Right Visual Placeholder */}
        <div className="flex justify-center items-center order-first md:order-last">
          <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center relative">
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-blue-100 flex items-center justify-center">
              <Code2 size={100} className="text-blue-600" />
            </div>

            <div className="absolute bottom-5 right-0 bg-white shadow-lg border border-gray-100 rounded-xl px-4 py-3">
              <p className="text-sm font-semibold text-gray-800">
                React Developer
              </p>
              <p className="text-xs text-gray-500">
                Learning & Building
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero

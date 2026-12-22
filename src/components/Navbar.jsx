import { useState } from 'react'
import { NavLink, Link } from 'react-router'
import { Menu, X, ArrowUpRight, Code2 } from 'lucide-react'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">

      <nav className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">

            <Code2 size={30} className="text-blue-600" />

            <span className="text-xl font-bold text-gray-900">
              Dipeen<span className="text-blue-600">.</span>
            </span>

          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (

              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200
                  ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                  }`
                }
              >
                {link.name}
              </NavLink>

            ))}

          </div>

          {/* Let's Talk Button */}
          <div className="hidden md:block">

            <Link
              to="/contact"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >

            {menuOpen
              ? <X size={26} />
              : <Menu size={26} />
            }

          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (

          <div className="md:hidden flex flex-col gap-4 pt-6 pb-3">

            {navLinks.map((link) => (

              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium
                  ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-gray-600'
                  }`
                }
              >
                {link.name}
              </NavLink>

            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 text-white text-center py-3 rounded-lg"
            >
              Let's Talk
            </Link>

          </div>

        )}

      </nav>

    </header>
  )
}

export default Navbar
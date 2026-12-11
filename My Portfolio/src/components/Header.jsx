import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="flex justify-between items-center px-6 py-4 font-bold relative bg-white shadow-sm sticky top-0 z-50">
      <a
        href="/"
        className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
      >
        <h1 className="text-lg md:text-xl font-bold text-gray-900 whitespace-nowrap">
          Aso Kamaran Hussein
        </h1>
      </a>

      <button
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        className="md:hidden p-2 rounded hover:bg-gray-100 transition-colors"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? '×' : '☰'}
      </button>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        <ul className="flex items-center gap-6 list-none text-sm font-medium text-gray-700">
          <li className="hover:text-teal-600 transition-colors duration-200">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded ${
                  isActive ? 'text-teal-600' : ''
                }`
              }
            >
              About
            </NavLink>
          </li>

          <li className="hover:text-teal-600 transition-colors duration-200">
            <a
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              href="#services"
            >
              Services
            </a>
          </li>

          <li className="hover:text-teal-600 transition-colors duration-200">
            <a
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              href="#projects"
            >
              Projects
            </a>
          </li>

          <li className="hover:text-teal-600 transition-colors duration-200">
            <a
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              href="#contact"
            >
              Contact
            </a>
          </li>

          <li className="hover:text-teal-600 transition-colors duration-200">
            <Link
              to="/english-education"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
            >
              English Education
            </Link>
          </li>
        </ul>

        <button className="border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:border-teal-600 hover:text-teal-600 transition-colors duration-200">
          EN | KU
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="flex flex-col items-center gap-6 md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 z-40 py-6">
          <ul className="flex flex-col items-center gap-5 list-none w-full">
            <li className="text-gray-700 hover:text-teal-600 transition-colors duration-200">
              <Link
                to="/about"
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
            </li>

            <li className="text-gray-700 hover:text-teal-600 transition-colors duration-200">
              <a
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                href="#services"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
            </li>

            <li className="text-gray-700 hover:text-teal-600 transition-colors duration-200">
              <a
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                href="#projects"
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </a>
            </li>

            <li className="text-gray-700 hover:text-teal-600 transition-colors duration-200">
              <a
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </li>

            <li className="text-gray-700 hover:text-teal-600 transition-colors duration-200">
              <Link
                to="/english-education"
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                English Education
              </Link>
            </li>
          </ul>

          <button className="border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:border-teal-600 hover:text-teal-600 transition-colors duration-200">
            EN | KU
          </button>
        </nav>
      )}
    </header>
  )
}
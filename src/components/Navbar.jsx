import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Perfect Pillow"
              className="h-12 md:h-16 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/certification" className="text-gray-700 hover:text-primary-400 font-medium transition-colors">
              Certification
            </Link>
            <Link to="/marketing" className="text-gray-700 hover:text-primary-400 font-medium transition-colors">
              Marketing
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-400 font-medium transition-colors">
              About
            </Link>
            <Link to="/resources" className="text-gray-700 hover:text-primary-400 font-medium transition-colors">
              Resources
            </Link>
            <a 
              href="#book-demo" 
              className="btn-primary"
            >
              Book Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-400 hover:bg-gray-100"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link
                to="/certification"
                className="text-gray-700 hover:text-primary-400 font-medium transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Certification
              </Link>
              <Link
                to="/marketing"
                className="text-gray-700 hover:text-primary-400 font-medium transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Marketing
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-primary-400 font-medium transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/resources"
                className="text-gray-700 hover:text-primary-400 font-medium transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Resources
              </Link>
              <a
                href="#book-demo"
                className="btn-primary text-center"
                onClick={() => setIsOpen(false)}
              >
                Book Demo
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

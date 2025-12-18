import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1">
            <img
              src="/logo.png"
              alt="Perfect Pillow"
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-400 text-sm">
              Turn pillow fittings into your most profitable patient acquisition system.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/certification" className="hover:text-primary-400 transition-colors">
                  Certification
                </Link>
              </li>
              <li>
                <Link to="/marketing" className="hover:text-primary-400 transition-colors">
                  Marketing Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-primary-400 transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#calculator" className="hover:text-primary-400 transition-colors">
                  ROI Calculator
                </a>
              </li>
              <li>
                <a href="#playbook" className="hover:text-primary-400 transition-colors">
                  Free Playbook
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-primary-400 transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get Started</h4>
            <a
              href="#book-demo"
              className="inline-block bg-primary-400 hover:bg-primary-500 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200"
            >
              Book a Demo Call
            </a>
            <p className="text-gray-400 text-sm mt-4">
              Questions? Email us at<br />
              <a href="mailto:hello@perfectpillow.com" className="text-primary-400 hover:text-primary-300">
                hello@perfectpillow.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Perfect Pillow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

import { Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="text-2xl font-bold">
              <span className="text-teal-400">Mahi</span>Portfolio
            </Link>
            <p className="mt-4 text-gray-400">
              WordPress Developer & Web Design Specialist creating beautiful, functional websites that help businesses
              grow online.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-teal-400 mr-3" />
                <a href="mailto:mahima.ujawane@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  mahima.ujawane@gmail.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-teal-400 mr-3" />
                <a href="tel:+91-7067545562" className="text-gray-300 hover:text-white transition-colors">
                  +91-7067545562
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-teal-400 mr-3 mt-1" />
                <span className="text-gray-300">Nagpur, MH, India</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://bytetobrain.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-teal-400 transition-colors"
                >
                  Visit My Blog
                </a>
              </li>
              <li>
                <Link href="#services" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#projects" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#support" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Development Support
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} Bytetobrain. All rights reserved. |{" "}
            <a
              href="https://bytetobrain.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-teal-300 transition-colors"
            >
              ByteToBrain.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

import { Download, ArrowRight } from "lucide-react"
import Link from "next/link"
import ProjectsSection from "@/components/projects-section"
import ServicesSection from "@/components/services-section"
import SkillsSection from "@/components/skills-section"
import SupportSection from "@/components/support-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              <span className="text-teal-600">Mahi</span>Portfolio
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="#about" className="text-gray-600 hover:text-teal-600 transition-colors">
                About
              </Link>
              <Link href="#services" className="text-gray-600 hover:text-teal-600 transition-colors">
                Services
              </Link>
              <Link href="#projects" className="text-gray-600 hover:text-teal-600 transition-colors">
                Projects
              </Link>
              <Link href="#support" className="text-gray-600 hover:text-teal-600 transition-colors">
                Support
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-teal-600 transition-colors">
                Contact
              </Link>
            </div>
            <Link
              href="#contact"
              className="bg-teal-600 text-white px-4 py-2 rounded-md hover:bg-teal-700 transition-colors"
            >
              Get in Touch
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-teal-50 to-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                  WordPress Developer & Web Design Specialist
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  I create beautiful, functional websites that help businesses grow online. Specializing in WordPress,
                  landing pages, and e-commerce solutions.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="#contact"
                    className="bg-teal-600 text-white px-6 py-3 rounded-md hover:bg-teal-700 transition-colors flex items-center"
                  >
                    Hire Me <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  <a
                    href="/resume.pdf"
                    download
                    className="border-2 border-teal-600 text-teal-600 px-6 py-3 rounded-md hover:bg-teal-50 transition-colors flex items-center"
                  >
                    Download Resume <Download className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img
                    src="/mahi-ujawane.png?height=320&width=320"
                    alt="Developer Portrait"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">My Services</h2>
              <div className="w-20 h-1 bg-teal-600 mx-auto mt-4 mb-6 rounded-full"></div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                I offer a range of services to help businesses establish a strong online presence.
              </p>
            </div>
            <ServicesSection />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">My Skills</h2>
              <div className="w-20 h-1 bg-teal-600 mx-auto mt-4 mb-6 rounded-full"></div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Here are the technologies and tools I specialize in.
              </p>
            </div>
            <SkillsSection />
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Recent Projects</h2>
              <div className="w-20 h-1 bg-teal-600 mx-auto mt-4 mb-6 rounded-full"></div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Take a look at some of my recent work for clients across various industries.
              </p>
            </div>
            <ProjectsSection />
          </div>
        </section>

        {/* Support Section */}
        <section id="support" className="py-20 bg-gradient-to-br from-teal-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Development & Job Support</h2>
              <div className="w-20 h-1 bg-teal-600 mx-auto mt-4 mb-6 rounded-full"></div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Beyond individual projects, I offer comprehensive support for your development and career needs.
              </p>
            </div>
            <SupportSection />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Get In Touch</h2>
              <div className="w-20 h-1 bg-teal-600 mx-auto mt-4 mb-6 rounded-full"></div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Have a project in mind or need support? Let's discuss how I can help you.
              </p>
            </div>
            <ContactSection />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

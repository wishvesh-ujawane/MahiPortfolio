"use client"

import { useState, useEffect } from "react"
import { ExternalLink } from "lucide-react"
import { useInView } from "react-intersection-observer"
import { cn } from "@/lib/utils"

// This would typically come from an API or JSON file
const projectsData = [
  {
    id: 1,
    title: "Certified Fertilizer Manufacturer",
    category: "WordPress",
    image: "/project-data/agrophos.png?height=600&width=800",
    description:
      "Custom WordPress website for a high-end certified fertilizer manufacturer with profile listing",
    link: "https://www.agrophos.com/",
  },
  {
    id: 2,
    title: "Clinic Website",
    category: "WordPress",
    image: "/project-data/digitalclinicindia.png?height=600&width=800",
    description: "Providing Reliable and Accessible Healthcare Solutions by Digital Clinic India powered by WordPress",
    link: "https://www.digitalclinicindia.com/",
  },
  {
    id: 3,
    title: "E-Learning Website",
    category: "WordPress",
    image: "project-data/certezy.png?height=600&width=800",
    description: "Empowering success with quality education and placements with Certezy, An E-learning platform designed in Wordpress. ",
    link: "https://certezy.com/",
  },
  {
    id: 4,
    title: "Personal Portfolio Website",
    category: "WordPress",
    image: "/project-data/praveendwivedi.png?height=600&width=800",
    description: "Personal Portfolio Website on WordPress for an excellement motivational speaker and life coach.",
    link: "https://www.praveendwivedi.com/",
  },
  {
    id: 5,
    title: "E-commerce Saree Website",
    category: "WooCommerce",
    image: "/project-data/rajsareehouse.png?height=600&width=800",
    description: "WooCommerce store for an saree company with subscription options and delivery scheduling.",
    link: "https://rajsareehouse.com/",
  },
  {
    id: 7,
    title: "Religious Landing Page",
    category: "Landing Page",
    image: "/project-data/shankhwalapanda.png?height=600&width=800",
    description: "High-converting landing page for all kind adhyatmik karm and a signup form. ",
    link: "https://shankhwalapanda.in/",
  },
  {
    id: 8,
    title: "A Dental Care Website",
    category: "Shopify",
    image: "/project-data/habbits.png?height=600&width=800",
    description: "Shopify Website for a dental care e-commerce business providing all the mouth essentials.",
    link: "https://www.habbits.in/",
  },
  {
    id: 9,
    title: "Herbal Consmetic Ecommerce Website",
    category: "Shopify",
    image: "/project-data/aqualogica.png?height=600&width=800",
    description: "A honasa consumer brand built on shopify with customized theme and product category.",
    link: "https://aqualogica.in/",
  },
  {
    id: 10,
    title: "Digital Cosmetic Shop",
    category: "Shopify",
    image: "/project-data/verymiss.png?height=600&width=800",
    description: "Shopify store for a cosmetic shop with custom product pages and integrated Instagram feed.",
    link: "https://verymiss.in/",
  },
]

const categories = ["All", "WordPress", "WooCommerce", "Shopify", "Landing Page"]

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All")
  const [filteredProjects, setFilteredProjects] = useState(projectsData)
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (filter === "All") {
      setFilteredProjects(projectsData)
    } else {
      setFilteredProjects(projectsData.filter((project) => project.category === filter))
    }
  }, [filter])

  return (
    <div ref={ref}>
      <div className="flex flex-wrap justify-center mb-10 gap-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-6 py-2 rounded-full transition-all ${
              filter === category ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className={cn(
              "bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-500",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            )}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                <span className="inline-block px-3 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full">
                  {project.category}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a target="_blank"
                href={project.link}
                className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors"
              >
                View Project <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

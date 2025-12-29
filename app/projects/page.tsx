import Link from "next/link"
import { ArrowLeft } from "lucide-react"

// This would typically come from an API or JSON file
const projectsData = [
  {
    id: 1,
    title: "Luxury Real Estate Website",
    category: "WordPress",
    image: "/placeholder.svg?height=600&width=800",
    description:
      "Custom WordPress website for a high-end real estate agency with property listings and agent profiles.",
    challenge:
      "The client needed a sophisticated platform that would showcase luxury properties while providing a seamless user experience for potential buyers.",
    solution:
      "I developed a custom WordPress theme with advanced property filtering, virtual tours integration, and a responsive design that looks stunning on all devices.",
    results:
      "The website saw a 40% increase in user engagement and helped the agency secure several high-value property deals within the first month of launch.",
    technologies: ["WordPress", "Custom PHP", "JavaScript", "SASS", "Google Maps API"],
    link: "#",
  },
  {
    id: 2,
    title: "Organic Food E-Commerce",
    category: "WooCommerce",
    image: "/placeholder.svg?height=600&width=800",
    description: "WooCommerce store for an organic food company with subscription options and delivery scheduling.",
    challenge:
      "The organic food company needed an online store that could handle both one-time purchases and recurring subscription boxes with specific delivery dates.",
    solution:
      "I built a WooCommerce store with custom subscription functionality, delivery date selection, and integration with their inventory management system.",
    results:
      "Online sales increased by 65% in the first quarter, and the subscription model helped create a steady revenue stream for the business.",
    technologies: ["WordPress", "WooCommerce", "Custom PHP", "JavaScript", "Stripe API"],
    link: "#",
  },
  {
    id: 3,
    title: "Fashion Boutique",
    category: "Shopify",
    image: "/placeholder.svg?height=600&width=800",
    description: "Shopify store for a fashion boutique with custom product pages and integrated Instagram feed.",
    challenge:
      "The boutique wanted a unique online presence that would reflect their brand identity while providing a seamless shopping experience.",
    solution:
      "I created a custom Shopify theme with dynamic product pages, size guides, and social media integration to showcase their Instagram content.",
    results:
      "The store saw a 50% reduction in cart abandonment and a 35% increase in average order value after the redesign.",
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS", "Instagram API"],
    link: "#",
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-4xl font-bold mt-6 mb-4 text-gray-900">My Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Explore my recent projects and see how I've helped businesses establish a strong online presence.
          </p>
        </div>

        <div className="space-y-24">
          {projectsData.map((project) => (
            <div key={project.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="relative h-80 lg:h-full rounded-lg overflow-hidden shadow-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="inline-block px-3 py-1 text-sm font-medium bg-gray-100 text-gray-800 rounded-full mb-4">
                  {project.category}
                </span>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">{project.title}</h2>
                <p className="text-lg text-gray-600 mb-6">{project.description}</p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">The Challenge</h3>
                    <p className="text-gray-600">{project.challenge}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">The Solution</h3>
                    <p className="text-gray-600">{project.solution}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">The Results</h3>
                    <p className="text-gray-600">{project.results}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={project.link}
                    className="inline-block px-6 py-3 bg-gray-900 text-white font-medium rounded-md hover:bg-gray-800 transition-colors"
                  >
                    View Live Project
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

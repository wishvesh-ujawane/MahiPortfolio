"use client"

import { Code, Layout, ShoppingCart, Globe, Palette, Zap } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: <Layout className="h-10 w-10 text-teal-600" />,
    title: "WordPress Development",
    description: "Custom WordPress websites tailored to your specific business needs and goals.",
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-teal-600" />,
    title: "E-Commerce Solutions",
    description: "WooCommerce and Shopify stores that drive sales and provide a seamless shopping experience.",
  },
  {
    icon: <Globe className="h-10 w-10 text-teal-600" />,
    title: "Landing Pages",
    description: "High-converting landing pages designed to capture leads and increase conversions.",
  },
  {
    icon: <Code className="h-10 w-10 text-teal-600" />,
    title: "Custom Development",
    description: "Bespoke web development solutions to address unique business challenges.",
  },
  {
    icon: <Palette className="h-10 w-10 text-teal-600" />,
    title: "Digital Marketing and SEO",
    description: "Effective, data-driven strategies that boost your online visibility, drive targeted traffic, and improve search engine rankings.",
  },
  {
    icon: <Zap className="h-10 w-10 text-teal-600" />,
    title: "Performance Optimization",
    description: "Speed up your website for better user experience and improved search engine rankings.",
  },
]

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <div
          key={index}
          className={cn(
            "bg-white p-8 rounded-lg border border-gray-100 shadow-sm transition-all duration-300",
            hoveredIndex === index ? "transform -translate-y-2 shadow-md border-teal-100" : "",
          )}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 rounded-lg mb-6">
            {service.icon}
          </div>
          <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.title}</h3>
          <p className="text-gray-600">{service.description}</p>
        </div>
      ))}
    </div>
  )
}

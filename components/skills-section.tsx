"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { useInView } from "react-intersection-observer"

const skills = [
  {
    category: "Development",
    items: [
      { name: "WordPress", level: 95 },
      { name: "HTML/CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "PHP", level: 80 },
      
    ],
  },
  {
    category: "E-Commerce",
    items: [
      { name: "WooCommerce", level: 90 },
      { name: "Shopify", level: 85 },
      { name: "Payment Gateways", level: 80 },
      { name: "Inventory Management", level: 75 },
    ],
  },
  {
    category: "Digital Marketing",
    items: [
      { name: "On Page SEO", level: 85 },
      { name: "Off Page SEO", level: 90 },
      { name: "SEM (Search Engine Marketing)", level: 80 },
      { name: "SMM (Social Media Marketing)", level: 75 },
    ],
  },
]

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(skills[0].category)
  const [animated, setAnimated] = useState(false)
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView) {
      setAnimated(true)
    }
  }, [inView])

  return (
    <div className="max-w-4xl mx-auto" ref={ref}>
      <div className="flex flex-wrap justify-center mb-10 gap-4">
        {skills.map((skill) => (
          <button
            key={skill.category}
            onClick={() => setActiveCategory(skill.category)}
            className={cn(
              "px-6 py-2 rounded-full transition-all",
              activeCategory === skill.category
                ? "bg-teal-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200",
            )}
          >
            {skill.category}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {skills
          .find((skill) => skill.category === activeCategory)
          ?.items.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium text-gray-900">{item.name}</span>
                <span className="text-gray-600">{item.level}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className={cn(
                    "bg-teal-600 h-2.5 rounded-full transition-all duration-1000 ease-out",
                    animated ? "w-full" : "w-0",
                  )}
                  style={{
                    width: animated ? `${item.level}%` : "0%",
                    transitionDelay: `${index * 200}ms`,
                  }}
                ></div>
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

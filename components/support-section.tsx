"use client"

import { Users, Award, ArrowRight } from "lucide-react"
import { useInView } from "react-intersection-observer"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function SupportSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <div
      ref={ref}
      className={cn(
        "max-w-5xl mx-auto transition-all duration-1000",
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
      )}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 rounded-lg mb-6">
            <Users className="h-8 w-8 text-teal-600" />
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">Development Support</h3>
          <p className="text-gray-600 mb-6">
            Need help with your development tasks or assignments? We have a pull of developers who offers comprehensive support for various development
            needs, including:
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">CMS & E-commerce Support</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">Web & App Development Support (both front end and back end)</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">CRM & Cloud Platform Support</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">BI & Data Visualization Support</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">Deployment & Integration Support</span>
            </li>
          </ul>
          <Link
            href="#contact"
            className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors"
          >
            Get Development Support <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 rounded-lg mb-6">
            <Award className="h-8 w-8 text-teal-600" />
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">Job & Interview Support</h3>
          <p className="text-gray-600 mb-6">
            Looking for guidance with your job search or upcoming interviews? I can help you prepare and succeed with:
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">Resume and portfolio review</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">Interview preparation and mock interviews</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">Technical assessment preparation</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-600 mr-2">•</span>
              <span className="text-gray-600">Career guidance and skill development</span>
            </li>
          </ul>
          <Link
            href="#contact"
            className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors"
          >
            Get Career Support <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="#contact"
          className="inline-block bg-teal-600 text-white px-8 py-4 rounded-md hover:bg-teal-700 transition-colors"
        >
          Let's Work Together
        </Link>
      </div>
    </div>
  )
}

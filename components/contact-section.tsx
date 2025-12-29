"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Send } from "lucide-react"

type InquiryType = "hire" | "development" | "job"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    inquiryType: "hire" as InquiryType,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    success?: boolean
    message?: string
  }>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRadioChange = (value: InquiryType) => {
    setFormData((prev) => ({ ...prev, inquiryType: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({})

    try {
      const response = await fetch("/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          inquiryType: formData.inquiryType,
        }).toString(),
      })
  
      const result = await response.json()
  
      if (result.success) {
        setSubmitStatus({
          success: true,
          message: "Thank you! Your message has been sent successfully.",
        })
        setFormData({
          name: "",
          email: "",
          message: "",
          inquiryType: "hire",
        })
      } else {
        throw new Error(result.error || "Unknown error")
      }
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "Something went wrong. Please try again later.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Your full name please..."
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="abc@xyz.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">What can I help you with?</label>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center">
                <input
                  type="radio"
                  id="hire"
                  name="inquiryType"
                  className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                  checked={formData.inquiryType === "hire"}
                  onChange={() => handleRadioChange("hire")}
                />
                <label htmlFor="hire" className="ml-2 text-gray-700">
                  Hire Me
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="development"
                  name="inquiryType"
                  className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                  checked={formData.inquiryType === "development"}
                  onChange={() => handleRadioChange("development")}
                />
                <label htmlFor="development" className="ml-2 text-gray-700">
                  Development Support
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="job"
                  name="inquiryType"
                  className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                  checked={formData.inquiryType === "job"}
                  onChange={() => handleRadioChange("job")}
                />
                <label htmlFor="job" className="ml-2 text-gray-700">
                  Job Support
                </label>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Tell me about your project or how I can help you..."
            ></textarea>
          </div>

          {submitStatus.message && (
            <div
              className={cn(
                "p-4 rounded-md",
                submitStatus.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800",
              )}
            >
              {submitStatus.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center w-full px-6 py-3 bg-teal-600 text-white font-medium rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors disabled:opacity-70"
          >
            {isSubmitting ? (
              <>Processing...</>
            ) : (
              <>
                Send Message <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

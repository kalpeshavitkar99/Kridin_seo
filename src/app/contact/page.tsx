'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { db } from '@/lib/firebase'
import { collection, addDoc, Timestamp } from 'firebase/firestore'

const Page = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [services, setServices] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleServiceChange = (serviceName: string) => {
    setServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((s) => s !== serviceName)
        : [...prev, serviceName]
    )
  }

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      alert('Please fill in all required fields.')
      return
    }

    const formData = {
      name,
      email,
      message,
      services,
      createdAt: Timestamp.now(),
    }

    try {
      setLoading(true)
      await addDoc(collection(db, 'contactForms'), formData)
      alert('Message sent successfully!')
      setName('')
      setEmail('')
      setMessage('')
      setServices([])
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const serviceOptions = [
    'Website Design',
    'Content Creation',
    'UI/UX Design',
    'Social Media Marketing',
    'Strategy & Consulting',
    'Other',
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-cyan-900/10 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center min-h-screen py-16 px-4">
        {/* Left image */}
        <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px] lg:h-[700px] mb-8 md:mb-0">
          <Image
            src="/cp_background.png"
            alt="contact"
            fill
            className="object-cover rounded-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl" />
        </div>

        {/* Right form */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 max-w-lg px-6 md:px-8 lg:px-12">
          <div className="text-center md:text-left">
            <h4 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Let's level up your <br />
              brand, together
            </h4>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              You can reach us anytime via{' '}
              <a
                href="mailto:arpita@kridinifytech.in"
                className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
              >
                arpita@kridinifytech.in
              </a>
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 rounded-xl bg-gray-900/50 border border-gray-700 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
            />
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-xl bg-gray-900/50 border border-gray-700 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
            />
            <textarea
              placeholder="Tell us about your project..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full p-4 rounded-xl bg-gray-900/50 border border-gray-700 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-400 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-3 text-gray-300">
              Services Interested In
            </label>
            <div className="grid grid-cols-2 gap-3">
              {serviceOptions.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-900/30 border border-gray-700 hover:border-cyan-400 transition-all duration-300 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={services.includes(option)}
                    onChange={() => handleServiceChange(option)}
                    className="w-4 h-4 text-cyan-400 bg-gray-700 border-gray-600 rounded focus:ring-cyan-400 focus:ring-2"
                  />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-semibold py-4 px-8 rounded-xl hover:from-cyan-500 hover:to-violet-600 transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50"
            onClick={handleSubmit}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Page

import React from 'react'
import { Instagram, Twitter, Linkedin, Youtube, Mail, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <div className="relative text-white text-base md:text-lg font-medium">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/footer.png')] bg-cover bg-center z-0" />

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-90 z-0" />

      {/* Content */}
      <div className="relative z-10 px-6 py-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-center flex-wrap mb-8">
          <h1 className="text-2xl font-bold">Kridinify</h1>
        </div>

        <hr className="border-white/30 mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4 text-sm leading-relaxed">
            <p>
              Enterprise-grade development and marketing platform for modern businesses.
              We accelerate digital transformation with unified solutions, reducing vendor
              dependencies and enabling faster time-to-market for innovative products.
            </p>

            <div>
              <span className="font-semibold text-lg block mb-2">Company Details</span>
              <p>
                Kridnify Technologies
                <br />Founded 2024 • Technology Services
                <br />Headquarters: Mumbai, Maharashtra, India
              </p>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <span className="font-semibold text-lg block mb-2">Solutions</span>
            <ul className="space-y-2">
              <li>Enterprise Development</li>
              <li>MVP Solutions</li>
              <li>Full-Stack Development</li>
              <li>Digital Marketing</li>
              <li>AI & Automation</li>
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <span className="font-semibold text-lg block mb-2">Contact</span>
            <ul className="space-y-3 mb-6">
              <a href="https://api.whatsapp.com/send?phone=917304747048" target='_blank'>
              <li className="flex items-center gap-3"><Phone size={20} />+91 73047 47048</li>
              </a>
              <a href="mailto:arpita@kridinifytech.in">
              <li className="flex items-center gap-3"><Mail size={20} />arpita@kridinifytech.in</li>
              </a>
            </ul>

            <span className="font-semibold text-lg block mb-2">Connect with us</span>
            <div className="flex gap-4 items-center mt-2">
              <a href="https://www.instagram.com/arpita.m.salve?igsh=c2d0dzQ0c3g0b2Y0&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-400 transition-colors">
                <Instagram size={26} />
              </a>
              <a href="https://x.com/officialkridin?s=11" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-blue-400 transition-colors">
                <Twitter size={26} />
              </a>
              <a href="https://www.linkedin.com/company/kridinify-tech/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-300 transition-colors">
                <Linkedin size={26} />
              </a>
              <a href="https://youtube.com/@kridin-1729?si=QtrgBk9sejrzc24Y" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-red-500 transition-colors">
                <Youtube size={26} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
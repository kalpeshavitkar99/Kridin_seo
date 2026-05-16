'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import StarsBackground from '../ui/StarsBackground'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <div className="relative bg-black">
      {/* Starry background behind the header */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <StarsBackground />
      </div>

      <div className=" px-8 py-2 flex justify-between items-center relative">
        <Link href="/" className="cursor-pointer">
          <Image src="/logo.png" alt="logo" width={100} height={100} />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 z-30">
          <Link href="/offering" className="hover:text-[#a259ff] font-bold text-white transition-colors cursor-pointer">Offering</Link>
          <Link href="/services" className="hover:text-[#a259ff] font-bold text-white transition-colors cursor-pointer">Services</Link>
          <Link href="/pricing" className="hover:text-[#a259ff] font-bold text-white transition-colors cursor-pointer">Pricing</Link>
          <Link href="/blogs" className="hover:text-[#a259ff] font-bold text-white transition-colors cursor-pointer">Blogs</Link>
          <Link href="/contact" className="hover:text-[#a259ff] font-bold text-white transition-colors cursor-pointer">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white text-3xl cursor-pointer z-30" onClick={toggleMenu}>
          {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </div>

        {/* Mobile Slide-in Menu */}
        <div
          className={`fixed top-0 left-0 h-full w-3/4 bg-black bg-opacity-90 text-white transform transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          } md:hidden z-40 p-6`}
        >
          <button className="text-white text-3xl mb-8" onClick={toggleMenu}>
            <HiOutlineX />
          </button>
          <nav className="flex flex-col gap-6 text-lg font-bold">
            <Link href="/offering" onClick={toggleMenu}>Offering</Link>
            <Link href="/services" onClick={toggleMenu}>Services</Link>
            <Link href="/pricing" onClick={toggleMenu}>Pricing</Link>
            <Link href="/contact" onClick={toggleMenu}>Contact</Link>
          </nav>
        </div>

        {/* Overlay when menu is open */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={toggleMenu}
          />
        )}
      </div>
    </div>
  )
}

export default Header

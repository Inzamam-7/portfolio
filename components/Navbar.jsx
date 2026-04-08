'use client'

import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

const Navbar = () => {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

    if (!mounted) return null

  const toggleTheme = () => {
    const currentTheme = theme === 'system' ? resolvedTheme : theme
    setTheme(currentTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="relative z-50 border-b-2">
      <nav
  className={`fixed w-full px-6 py-4 flex justify-between items-center ${
    mounted
      ? resolvedTheme === "dark"
        ? "bg-black"
        : "bg-white shadow-md rounded-xl"
      : ""
  }`}
>

        <a href="#top">
          <Image src={resolvedTheme === 'dark' ? assets.dark_logo : assets.my_logo} alt="logo" className="w-28 cursor-pointer bg-transparent rounded-2xl" />
        </a>


        <ul className={`hidden md:flex items-center gap-6 lg:gap-8
                        rounded-full px-10 py-2
                        shadow-sm backdrop-blur-md`}>
          <li><a href="#top">Home</a></li>
          <li><a href="#about">About Me</a></li>
          <li><a href="#work">My Work</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="flex items-center gap-4">
          {mounted && (
            <button onClick={toggleTheme}>
              <Image
                src={resolvedTheme === 'dark' ? assets.sun_icon : assets.moon_icon}
                alt="theme-toggle"
                className="w-6"
              />
            </button>
          )}

          <a
            href="#contact"
            className={`hidden md:flex items-center gap-2 px-4 py-2
            rounded-full shadow-2x ${resolvedTheme === 'dark' ? "bg-white text-black border-2" : "bg-gray-900 text-white"}`}
          >
            Contact
            <Image src={assets.arrow_icon} alt="arrow" className="w-3" />
          </a>

          {/* Mobile Menu Button */}
          <button
            className="block md:hidden ml-2"
            onClick={() => setMenuOpen(true)}
          >
            {mounted && (
              <Image
                src={resolvedTheme === 'dark' ? assets.menu_white : assets.menu_black}
                alt="menu"
                className="w-6"
              />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-64 h-screen
                    ${resolvedTheme === 'dark' ? "bg-gray-950 text-white":"bg-white text-gray-900"}
                    shadow-xl z-50
                    transform transition-transform duration-500
                    ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Close Button */}
        <div
          className="absolute right-4 top-4 cursor-pointer"
          onClick={() => setMenuOpen(false)}
        >
          {mounted && (
            <Image
              src={resolvedTheme === 'dark' ? assets.close_white : assets.close_black}
              alt="close"
              className="w-5"
            />
          )}
        </div>

        {/* Sidebar Links */}
        <ul className="flex flex-col gap-6 mt-20 px-8 text-lg">
          <li><a href="#top" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About Me</a></li>
          <li><a href="#work" onClick={() => setMenuOpen(false)}>My Work</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
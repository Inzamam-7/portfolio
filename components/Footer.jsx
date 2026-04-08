'use client'

import { assets } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { useState, useEffect } from 'react'
const Footer = () => {

      const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null
  return (
    <div className='mt-10'>
        <div className='text-center'>
            <Image src={resolvedTheme === 'dark' ? assets.dark_logo : assets.my_logo} alt="logo" className="w-36 mx-auto mb-2 bg-transparent rounded"/>

            <div className='w-max flex items-center gap-2 mx-auto'>
                 <Image src={assets.mail_icon} alt="" className="w-6 mx-auto"/>
                 inzamamulhaqueata@gmail.com
            </div>
        </div>
        <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] py-6'>
            <p>© 2026 Inzamam. All rights reserved</p>
            <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
                <li><a target="_blank" href='https://github.com/Inzamam-7?tab=repositories'>Github</a></li>
                <li><a target="_blank" href='https://www.linkedin.com/in/inzamamul-haque-ata-34b476221'>LinkedIn</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer
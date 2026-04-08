'use client'
import { assets } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'
import { motion } from "motion/react"
const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4'>
      <motion.div 
      initial={{scale:0}} 
      whileInView={{scale:1}}
      transition={{duration:1, type:"spring", stiffness:100}}
      className="w-32 h-32 rounded-full overflow-hidden">
        <Image
          src={assets.my_image}
          alt="Profile picture"
          width={128}
          height={128}
          className="object-cover w-full h-full"
        />
      </motion.div>

      <motion.h3
      initial={{y:-20, opacity:0}} 
      whileInView={{y:0, opacity:1}}
      transition={{duration:0.6, delay:0.3}}
      className='flex items-end gap-2 text-xl md:text-2xl mb-1 text-center font-bold'
      >
        Hi! I'm Inzamamul Haque Ata
        <Image 
        src={assets.hand_icon} 
        sizes="20px" 
        alt="hand" 
        className='h-10 w-10' 
        />
      </motion.h3>

      <h1 className='text-xl md:text-[40px] sm:font-medium'>Mern Stack Developer</h1>

      <p className='max-w-2xl mx-auto sm:text-xl'
      >Aspiring software developer focused on building responsive and user-friendly web applications.
      </p>

      <div 
      className='flex flex-col sm:flex-row items-center gap-4 mt-4'
      >
        <motion.a 
        initial={{y:30, opacity:0}}
        whileInView={{y:0, opacity:1}}
        transition={{duration:0.6, delay:1.2}}
        href='#contact' 
        className='px-10 py-3 border rounded-full bg-black text-white flex items-center gap-2'
        >Contact me 
        <Image 
        src={assets.right_arrow_white}
         alt="" 
         sizes='24px' 
         />
         </motion.a>

        <motion.a 
        initial={{y:30, opacity:0}}
        whileInView={{y:0, opacity:1}}
        transition={{duration:0.6, delay:1.2}}
        href='/sample-resume.pdf' 
        download className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2'
        >My Resume 
        <Image 
        src={assets.download_icon} 
        height={16} 
        width={16} 
        alt="" 
        className="" 
        />
        </motion.a>
      </div>
    </div>
  )
}

export default Header
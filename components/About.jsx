'use client'
import { assets, infoList, toolsData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'
import { motion } from "motion/react"
const About = () => {
    return (
        <motion.div
        initial={{y:-20, opacity:0}} 
      whileInView={{y:0, opacity:1}}
      transition={{duration:0.8, delay:0.5}} 
        id='about' className='w-full px-[12%] py-10 scroll-mt-10'>
            <h4 className='text-center mb-2 text-lg'>Introduction</h4>
            <h2 className='text-center text-5xl'>About me</h2>

            <div className='flex flex-col w-full lg:flex-row items-center gap-10 my-10'>
                <div className='w-64 sm:w-80 rounded-3xl max-w-none pl-10'>
                    <Image
                        src={assets.my_image}
                        alt="user"
                        width={250}
                        height={350}
                        className='rounded-3xl'
                    />
                </div>
                <div className='flex-1'>
                    <p className='mb-5 max-w-2xl text-justify'>
                        I am a MERN stack developer with a strong interest in building clean, responsive, and reliable web applications. I work with React, Node.js, Express, and MongoDB, focusing on good code structure and user-friendly design. I enjoy learning new technologies and continuously improving my development skills.
                    </p>

                    <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                        {infoList.map(({ icon, iconDark, title, description }, index) => (
                            <motion.li
                            whileHover={{scale:1.05}} 
                            key={index} className='border border-gray-400 rounded-xl p-6 cursor-pointer bg-lightHover mt-3 hover:-translate-y-1 transition-transform duration-300 shadow-2xs'>
                                <Image
                                    src={icon}
                                    alt={title}
                                    width={28}
                                    height={28}
                                    className='mt-3'
                                />
                                <h3 className='my-4 font-semibold text-gray-700'>{title}</h3>
                                <p className='text-gray-600 text-sm'>{description}</p>
                            </motion.li>
                        ))}
                    </ul>

                    <h4 className='my-6 text-gray-700'>Tools I use</h4>

                    <ul className='flex items-center gap-4 sm:gap-5'>
                        {toolsData.map((tool,index) =>(
                            <li key={index} className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 transition-transform duration-300'>
                                <Image
                                src={tool}
                                alt='Tool'
                                className='w-5 sm:w-7'
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    )
}

export default About
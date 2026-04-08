'use client'
import { assets, workData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'
import { motion } from "motion/react"
const Work = () => {
    return (
        <motion.div
        initial={{y:-20, opacity:0}}
        whileInView={{y:0, opacity:1}}
        transition={{duration:0.8, delay:0.5}}
        id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
            <h4 className='text-center mb-2 text-2xl'>My portfolio</h4>
            <h2 className='text-center text-5xl'>My latest work</h2>

            <p className='text-center max-w-2xl mx-auto mt-5 mb-12'>
                Explore some of the projects I’ve developed as a MERN Stack Developer. These projects highlight my ability to build responsive, scalable, and user-friendly web applications using MongoDB, Express.js, React, and Node.js.
            </p>

            <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 my-10'>
                {workData.map((project, index) => (
                    <motion.div
                    whileHover={{scale:1.05}} 
                    key={index}
                        className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group'
                        style={{ backgroundImage: `url(${project.bgImage})` }}>
                        <div className='bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-2 px-5 flex items-center justify-between duration-300 group-hover:bottom-7'>
                            <div>
                                <h2 className='font-semibold'>{project.title}</h2>
                                <p className='text-sm text-gray-700'>{project.description}</p>
                            </div>
                            <div className='border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_black] group-hover:bg-lime-300 transition-transform duration-300'>
                                <Image src={assets.send_icon} alt="" className="w-5" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}

export default Work
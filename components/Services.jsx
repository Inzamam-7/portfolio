'use client'
import { assets, serviceData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'
import { motion } from "framer-motion"
const Services = () => {
    return (
        <motion.div
        initial={{y:-20, opacity:0}}
        whileInView={{y:0, opacity:1}}
        transition={{duration:0.8, delay:0.5}}
         id='services' className='w-full px-[12%] py-10 scroll-mt-10'>
            <h4 className='text-center mb-2 text-2xl'>What I Offer</h4>
            <h2 className='text-center text-5xl'>My Services</h2>

            <p className='text-center max-w-2xl mx-auto mt-5 mb-12'>
                I am a MERN stack developer with a strong intrest in building clean, responisve and reliable web applications. I work with React, Node.js, Express and Mongodb focusing on user-friendly design. I enjoy learning and continuously improving my skills.
            </p>

            <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-10'>
                    {serviceData.map(({icon,title,description,link},index) =>(
                        <motion.div
                        whileHover={{
                            scale:1.05,
                        }}
                        
                        key={index} 
                        className='border border-gray-400 px-8 py-8 rounded-lg cursor-pointer hover:-translate-y-1 transition-transform duration-300 bg-lightHover shadow-2xs'>
                            <Image
                            src={icon}
                            alt={title}
                            className='w-10'
                            />
                            <h3 className='text-lg my-4 text-gray-700 font-medium'>{title}</h3>
                            <p className='text-sm text-gray-600 leading-5'>
                                {description}
                            </p>
                            <a href={link} className='flex items-center gap-2 text-sm mt-5'>
                                Read more <Image src={assets.right_arrow} alt="" className='w-5'/>
                            </a>
                        </motion.div>
                    ))}
            </div>
        </motion.div>
    )
}

export default Services
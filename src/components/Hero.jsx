import React from 'react'
import hero from "../assets/hero.png"

export default function Hero() {
    return (
        <div className='flex items-center flex-col justify-center h-screen text-white bg-cover bg-center
   
    '
            style={{
                backgroundImage: `linear-gradient(rgba(8, 0, 58, 0.7) ,rgba(8, 0, 58, 0.7)) , url(${hero})`
            }}
        >
            <div className="content text-center flex flex-col gap-4 max-w-3xl ">
                <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold '>We Ensure better education for a better world</h1>
                <p className='text-normal '>Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education</p>
                <button className='bg-white px-4 py-2 rounded-full max-w-fit mx-auto text-black cursor-pointer md:px-6 '>
                    Explore more
                </button>
            </div>


        </div>
    )
}

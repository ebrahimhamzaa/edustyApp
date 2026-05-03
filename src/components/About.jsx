import React from 'react'
import Title from './Title'
import about from "../assets/about-Bupj5-5F.png"
import play from "../assets/play-icon-DiRyRcRm.png"

export default function About() {
  return (
    <div id='about' className='pt-15 container-app'>
        <div className='flex md:flex-row md:gap-0 gap-5 flex-col justify-between items-center'>
            <div className='basis-full md:basis-[45%] rounded-2xl overflow-hidden relative max-md:order-2 '>
                <img src={about} alt="about" className='w-full' />
                <img src={play} alt="play-icon" className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-15 cursor-pointer ' />

            </div>
            <div className='basis-full md:basis-[45%] max-md:order-1'>
                <Title text = "ABOUT UNIVERSITY" title = "Nurturing Tomorrow's Leaders Today" />
                <p className='mt-3 text-gray-600'>Embark on a transformative educational journey with our university's comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education.</p>
                <p className='my-6 text-gray-600'>With a focus on innovation, hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools, and communities.</p>
                <p className='text-gray-600'>Whether you aspire to become a teacher, administrator, counselor, or educational leader, our diverse range of programs offers the perfect pathway to achieve your goals and unlock your full potential in shaping the future of education.</p>

            </div>

        </div>
      
    </div>
  )
}

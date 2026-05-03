import React from 'react'
import Title from './Title'
import program0 from "../assets/program-0.png"
import program1 from "../assets/program-1.png"
import program2 from "../assets/program-2.png"
import cap1 from "../assets/download (1).png"
import cap2 from "../assets/download (2).png"
import cap3 from "../assets/download (3).png"

export default function Program() {
    const programImages = [program0, program1, program2];
    const caption = [
        {
            image: cap1,
            text: "Graduation Degree"
        },
        {
            image: cap2,
            text: "Masters Degree"
        },
        {
            image: cap3,
            text: "Post Graduation"
        }
    ]

  return (
    <div id='program' className='py-30 container-app'>
        <Title text = "Our PROGRAM" title = "What We Offer" />
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-15'>
            {programImages.map((img , index)=>
            <div key={index} className='rounded-lg overflow-hidden cursor-pointer relative group '>
                <img src={img} alt="progaram" />
                <div className=' flex flex-col gap-4 items-center justify-center absolute inset-0 text-white opacity-0
                 translate-y-full  w-full  group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300
                 bg-black/50
                 '>
                    <img className='w-15' src={caption[index].image} alt="image" />
                    <p className='text-md font-bold'>{caption[index].text}</p>

                </div>
               
            </div>
            )}

        </div>
        
      
    </div>
  )
}

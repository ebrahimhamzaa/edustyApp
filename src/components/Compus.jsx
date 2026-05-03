import React from 'react'
import Title from './Title'
import g1 from "../assets/gallery-1-HP2uKW94.png"
import g2 from "../assets/gallery-2-DYatBGZh.png"
import g3 from "../assets/gallery-3-C4KpO1U2.png"
import g4 from "../assets/gallery-4-LJEJ329C.png"

export default function Compus() {
    const gImages = [g1, g2, g3, g4]
    return (
        <div id="campus" className='container-app pt-15'>
            <Title text="Gallery" title="Campus Photos" />
            <div className='grid grid-cols-2   md:grid-cols-4 gap-4  mt-8'>
                {gImages.map((image, index) =>

                    <img key={index} src={image} className='w-full max-w-60 rounded-2xl h-auto  object-cover' />
                )}

            </div>

            <button className='w-45 block mx-auto  mt-8 bg-primary text-white rounded-full px-4 py-2 cursor-pointer'>
                See more here
            </button>


        </div>
    )
}

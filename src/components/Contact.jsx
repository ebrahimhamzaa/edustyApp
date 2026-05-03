import React from 'react'
import Title from './Title'
import msg from "../assets/msg-icon-ClKDHhj8.png"
import icon1 from "../assets/download (4).png"
import icon2 from "../assets/download (5).png"
import icon3 from "../assets/download (6).png"
import ContactFrom from './ContactFrom'

export default function Contact() {
  return (
    <div id = "contact" className='container-app'>
        <Title text = "Get in Touch" title = "Contact Us" />
        <div className='flex flex-col max-md:gap-6 md:flex-row justify-between md:gap-3.5  mt-10 '>
            <div className='w-full max-w-md '>
                <div className='flex gap-5 items-center mb-6'>
                    <h3 className='font-semibold text-2xl'>Send us a message</h3>
                    <img src={msg} alt="msg" className='w-10' />
                </div>
                <p className='text-[#676767] max-w-sm mb-4'>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
                  <ul>
                    <li className='flex items-center gap-4 mb-4'>
                        <img src={icon1} alt="icon" className='w-7' />
                        <p className='text-[#676767]'>Contact@GreatStack.dev</p>

                    </li>
                    <li className='flex items-center gap-4 mb-4'>
                        <img src={icon2} alt="icon" className='w-7' />
                        <p className='text-[#676767]'>+1 123-456-7890</p>

                    </li>
                    <li className='flex items-center gap-4'>
                        <img src={icon3} alt="icon" className='w-7' />
                        <p className='text-[#676767]'>77 Massachusetts Ave, CambridgeMA 02139 <br/>, United States</p>

                    </li>
                   
                  </ul>



            </div>
            <ContactFrom />
            

        </div>
      
    </div>
  )
}

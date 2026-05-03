import React from 'react'

export default function ContactFrom() {
  return (
    <form className='w-full md:max-w-md  '>
      <div className='flex flex-col gap-1 mb-2'>
        <label  className=' font-bold text-gray-500'>Your name</label>
        <input type="text" className='bg-[#ebecfe] py-2 px-4 text-sm outline-none' placeholder='Enter Your name' />
      </div>
      <div className='flex flex-col gap-1 mb-2'>
        <label  className=' font-bold text-gray-500'>Phone Number</label>
        <input type="number" className='bg-[#ebecfe] py-2 px-4 text-sm outline-none' placeholder='Enter Your phone' />
      </div>
      <div className='flex flex-col gap-1 mb-2'>
        <label  className=' font-bold text-gray-500'>Your Email</label>
        <input type="email" className='bg-[#ebecfe] py-2 px-4 text-sm outline-none' placeholder='Enter Your email' />
      </div>
      <div className='flex flex-col gap-1'>
        <label  className=' font-bold text-gray-500'>Write your messages here</label>
        <textarea  rows={6} className='bg-[#ebecfe] py-2 px-4 text-sm outline-none' placeholder='Enter Your messages' />
      </div>


      
    </form>
  )
}

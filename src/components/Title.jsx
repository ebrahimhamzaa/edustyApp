import React from 'react'

export default function Title({text , title}) {
  return (
    <div className='text-center '>
        <p className='text-primary text-sm font-bold mb-2'>{text}</p>
        <h2 className='text-secondary font-bold text-2xl'>{title}</h2>
      
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import logo from "../assets/logo-DUdXW4nF.png"
import burger from "../assets/download.png"
import close from "../assets/close_icon.svg"

export default function Navbar() {

    const [isOpen , setIsOpen]= useState(false)
    const [sticky, setSticky] = useState(false);

    useEffect(()=> {
         const handleScroll = ()=> {
            window.scrollY > 50 ? setSticky(true) : setSticky(false)
         }
         window.addEventListener('scroll' , handleScroll)

         return () => window.removeEventListener('scroll', handleScroll);

    } , [])
  return (
    <nav className ={`container-app py-4  text-white fixed top-0 left-0 w-full z-50
    ${sticky ? "bg-primary shadow-md py-2" : "bg-transparent"}
    `}>
        <div className='flex justify-between items-center  '>
            <img src={logo} alt="logo" className='w-30 ' />

        {/* Desktop icons */}
        <ul className='items-center hidden md:flex gap-3 '>
            <li><a href="#home">Home</a></li>
            <li><a href="#program">Program</a></li>
            <li><a href="#about">About us</a></li>
            <li><a href="#campus"> Campus</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
        </ul>
      <a href="#contact">
          <button className='text-black bg-white px-4 py-2 rounded-full cursor-pointer hidden md:flex '>
            Contatc us
        </button>
      </a>
        {/* burger icon on mobile */}
        <img
        onClick={()=> setIsOpen(!isOpen)}
        src={burger} alt="burger-icon" className='w-7  flex md:hidden cursor-pointer' />

         {/* Mobile Links */}
         <ul className={`md:hidden flex flex-col gap-3 items-center pt-15 fixed top-0 right-0 bg-primary h-screen w-55 transition-transform duration-300
            ${isOpen ? "translate-x-0" : "translate-x-full" }
            `}>
                <img
                onClick={()=> setIsOpen(!isOpen)}
                src={close} alt="close-icon" className='w-4 absolute top-4 right-3' />
              <li><a onClick={()=> setIsOpen(!isOpen)} href="#home">Home</a></li>
            <li><a onClick={()=> setIsOpen(!isOpen)} href="#program">Program</a></li>
            <li><a onClick={()=> setIsOpen(!isOpen)} href="#about">About us</a></li>
            <li><a onClick={()=> setIsOpen(!isOpen)} href="#campus"> Campus</a></li>
            <li><a onClick={()=> setIsOpen(!isOpen)} href="#testimonials">Testimonials</a></li>
             <a href="#contact">
          <button className='text-black bg-white px-4 py-2 rounded-full cursor-pointer  '>
            Contatc us
        </button>
      </a>

         </ul>
        </div>
         

    </nav>
  )
}
 
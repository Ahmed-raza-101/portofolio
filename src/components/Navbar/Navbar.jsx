import React, { useEffect, useState } from 'react'
import { FaGithub,  FaLinkedin } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { GiCrossedBones } from "react-icons/gi";

const Navbar = () => {
    const menuItems = [
        {id:"about", label:"About"},
        {id:"skills", label:"Skills"},
        {id:"experiance", label:"Experiance"},
        {id:"work", label:"Work"},
        {id:"education", label:"Education"},
]
const [activeSection, setActiveSection] = useState("");
const [isOpen, setIsOpen] = useState(false);
const [scroll, setScroll] = useState(false);
const handleClick = (sectionId) =>{
    setActiveSection(sectionId);
    setIsOpen(false);
}
useEffect(()=>{
    const handleScroll = () =>{
        setScroll(window.scroll = 50);
    }
window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [])
  return (
  <nav       className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        scroll ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}>
   <div className='text-white py-5 flex justify-between items-center'>
   <div className='text2xl font-semibold cursor-pointer'>
    <span className='text-[#8245ec]' >&lt;</span>
    <span className='text-[white]' >Ahmed</span>
    <span className='text-[#8245ec]' >/</span>
    <span className='text-[white]' >Raza</span>
    <span className='text-[#8245ec]' >&gt;</span>
    </div> 
    <ul className='hidden md:flex space-x-8 text-gray-300 '>
        {menuItems.map((item)=>{
           return( <li key={item.id} >
                 <a  href={`#${item.id}`} onClick={()=>handleClick(item.id)} className={`hover:text-[#8245ec] cursor-pointer ${activeSection === item.id ? "#8245ec": ""}`}>{item.label}</a>
            </li>
            )
        })}
    </ul>
    <div className='hidden md:flex space-x-4 '>
    <a 
    href="https://github.com/Ahmed-raza-101"
    target='_blank'
    rel='noopener noreferrer'
    className='text-gray-300 hover:text-[#8245ec]'
    >
    <FaGithub />
    </a>
      <a 
    href="https://www.linkedin.com/in/ahmed-raza-53b473340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
    target='_blank'
    rel='noopener noreferrer'
    className='text-gray-300 hover:text-[#8245ec]'
    >
    <FaLinkedin />
    </a>
    
    </div>
    <div className='md:hidden '>
        {
            isOpen ? (
                <GiCrossedBones onClick={()=> setIsOpen(false)} className='text-gray-300 hover:text-[#8425ec] ' />
            ) :(
                <FiMenu className='text-gray-300 hover:text-[#8425ec]' onClick={()=>setIsOpen(true)} />
            )
        }
    </div>
    
    
   </div>
   {isOpen &&(
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-11/12 max-w-sm  bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 bg-opacity-90 backdrop-blur-lg z-50 rounded-xl shadow-2xl md:hidden p-6 animate-fade-in transition-all duration-300">
        <ul className='flex flex-col items-center space-y-4 text-gray-300 py-5 '>
        {menuItems.map((item)=>{
            return(
           <li key={item.id} >
                 <a  href={`#${item.id}`} onClick={()=>handleClick(item.id)} className={`hover:text-[#8245ec] cursor-pointer ${activeSection === item.id ? "#8245ec": ""} text-black`}>{item.label}</a>
            </li>
            )
        })}
        <div className='flex space-x-3'>
             <a 
    href="https://github.com/Ahmed-raza-101"
    target='_blank'
    rel='noopener noreferrer'
    className='text-slate-800 hover:text-slate-600'
    >
    <FaGithub />
    </a>
       <a 
    href="https://www.linkedin.com/in/ahmed-raza-53b473340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
    target='_blank'
    rel='noopener noreferrer'
    className='text-slate-800 hover:text-slate-600'
    >
    <FaLinkedin />
    </a>
        </div>
        </ul>
    </div>
   )}
  </nav>
  )
}

export default Navbar
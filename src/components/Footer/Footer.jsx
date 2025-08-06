import React from 'react'
import { FaGithub,  FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId)=>{
    const section = document.getElementById(sectionId);
    if(section){
      section.scrollIntoView({behavior: "smooth"})
    }
  }
  return (
   <footer className='py-8 sm:px-[16vw] md:px-[8vw] lg:px-[20vw] '>
    <div className='mx-auto container text-center'>
      <h3 className='text-2xl font-semibold text-purple-500'>Ahmed Raza</h3>
      <nav className='flex  flex-wrap justify-center space-x-4 sm:space-x-6'>\
        {[
          {name:"About", id:"about"},
          {name:"Skills", id:"skills"},
          {name:"Experiance", id:"experiance"},
          {name:"Projects", id:"work"},
          {name:"Education", id:"education"}
        ].map((item,Index)=>(
          <button key={Index} className='sm:text-base text-white text-xs my-1 hover:text-purple-500' onClick={()=>handleScroll(item.id)}>{item.name}</button>
        ))
        }
      </nav>
      {/* Social Media Icons */}
     <div className='flex flex-wrap justify-center space-x-4 mt-2'>
      {[
        {icons: < FaGithub/>, link: "https://github.com/Ahmed-raza-101" },
        {icons: <FaLinkedin/>, link:"https://www.linkedin.com/in/ahmed-raza-53b473340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"}
      ].map((item, Index)=>(
        <a key={Index} target='_blank' rel='noopener noreferrer' href={item.link} className='text-2xl text-gray-300 hover:text-purple-500 transition-transform transform hover:scale-110 '>{item.icons}</a>
      ))
      }
     </div>
     <p className='md:text-base text-xs  text-gray-400 text-center mt-1 '>&copy; Ahmed Raza, All Rights Reserved</p>
    </div>
   </footer>
  )
}

export default Footer
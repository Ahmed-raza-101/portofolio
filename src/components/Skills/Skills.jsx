import React from 'react'
import { SkillsInfo } from '../../constants';
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
   <section id='skills' className='py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] bg-skills-gradient clip-path-custom '>
  <div className='text-center flex flex-col justify-center items-center text-white text-3xl sm:text-4xl font-bold mb-8'>
    <h3>Skills</h3>
    <div className='w-24 h-1 bg-[#8245ec] '></div>
    <p className='text-gray-300 text-xl md:text-lg font-semibold mt-2'> A collection of my technical skills and expertise honed through various projects and experiences</p>
  </div>
  <div className='flex flex-wrap gap-1 lg:gap-5 justify-between'>

    {SkillsInfo.map((category)=>(
      <div
      key={category.title}
      className='bg-gray-900 backdrop-blur-md w-full sm:w-[48%] px-6 sm:px-10 py-8 sm:py-6 rounded-2xl border border-white shadow-  shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]'
      >
     <h3 className='text-gray-400 text-2xl sm:text-3xl font-semibold text-center mb-4 '>
      {category.title}
     </h3>
         <Tilt
    // className='w-48 h-48 sm:w-64 sm:h-64 md:w-[34rem] md:h-[34rem] border-4 border-[#8245ec]'
    tiltMaxAngleX={20}
    tiltMaxAngleY={20}
    transitionSpeed={1000}
    gyroscope={true}
    scale={1.05}
    perspective={1000}

    >
     <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 w-full'>
      {category.skills.map((skills)=>(
        <div key={skills.name} className='flex items-center justify-center bg-transparent border border-gray-700 rounded-3xl text-center space-x-2 px-2 py-2 sm:px-2 sm:py-2 '>
          <img src={skills.logo} alt={skills.name} className='w-6 h-6 sm:w-8 sm:h-8'/>
          <span className='text-gray-300 text-xs sm:text-sm '>{skills.name}</span>
        </div>
      ))}
     </div>
     </Tilt>
      </div>
    ))}
    
  </div>
   </section>
  )
}

export default Skills
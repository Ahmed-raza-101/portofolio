import React, { useState } from 'react'
import {projects } from "../../constants";
import { GiCrossedBones } from "react-icons/gi";

const Work = () => {

  const [selectedProject, setSelectedProject] = useState(null)
  const handleopenModel = (project) =>{
    setSelectedProject(project)
  }
  const handleCloseModel =()=>{
    setSelectedProject(null);
  }
  return (
   <section className='py-24 pb-24 sm:px-[12vw] md:px-[8vw] lg:px-[20vw] relative ' id='work'>
   {/* title sect  */}
   <div className='text-center mb-16'>
    <h2 className='text-4xl text-white font-bold '>PROJECTS</h2>
    <div className='w-44 h-1 bg-[#8245ec] mx-auto'></div>
      <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
   </div>
   <div
   className='grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 '>
    {projects.map((project)=>(
      <div onClick={()=>handleopenModel(project)} key={project.id} className='bg-gray-900 border border-white rounded-2xl shadow-2xl backdrop:blur-md overflow-hidden hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300 cursor-pointer'>
        <div className='p-4'>
          <img src={project.image} alt={project.title} className='w-full h-48 rounded-xl object-cover' />
        </div>
        <h3 className='text-2xl text-white text-center mb-3'>{project.title}</h3>
        <p className='text-gray-300 text-center text-sm font-semibold line-clamp-3 mb-3 px-2'>{project.description}</p>
        <div className='mb-16 p-4'>
          {project.tags.map((tag, Index)=>(
            <span key={Index} className='bg-gray-900 text-[#8245ec] rounded-full text-sm font-semibold m-4 shadow-md shadow-purple-500 px-2 mr-2 mb-3 inline-block '>{tag}</span>
          ))}
        </div>
      </div>
    ))}
   </div>
   {/* Model */ }
   {selectedProject &&(
    <div className='fixed inset-0 flex justify-center items-center z-50 bg-opacity-90 bg-black p-4'>
      <div className='bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative'>
        <div className='flex justify-end p-4'>
        <button onClick={handleCloseModel} className='text-3xl text-white font-bold hover:text-purple-500'>
         <GiCrossedBones/>
        </button>
        </div>
        <div className='flex flex-col'>
          <div className='w-full flex justify-center bg-gray-900 px-4 '>
            <img src={selectedProject.image} alt={selectedProject.title} className='object-contain w-[95%] lg:w-full shadow-2xl rounded-xl' />
          </div>
          <div className='lg:p-8 p-6'>
            <h3 className='lg:text-3xl text-white font-bold text-md mb-4'>{selectedProject.title}</h3>
            <p className='text-xs lg:text-base text-gray-400 mb-6'>{selectedProject.description}</p>
            <div className='flex flex-wrap mb-6 gap-2'>
              {selectedProject.tags.map((tag,Index)=>(
                <span key={Index} className='bg-gray-900 text-[#8245ec] rounded-full text-sm font-semibold m-4 shadow-md shadow-purple-500 px-2  '>{tag}</span>
              ))}
            </div>
            <div className='flex gap-4'>
              <a href={selectedProject.github} target='_blank' rel='noopener noreferrer' className='w-1/2 bg-gray-800 hover:bg-purple-600 text-gray-400 lg:px-5 lg:py-2 px-2 py-1 lg:text-base text-xs text-center font-semibold rounded-xl  '>View Code</a>
               <a href={selectedProject.webapp} target='_blank' rel='noopener noreferrer' className='w-1/2 bg-purple-800 hover:bg-purple-600 text-gray-400 lg:px-5 lg:py-2 px-2 py-1 lg:text-base text-xs text-center font-semibold rounded-xl  '>View Live</a>
            </div>
          </div>
        </div>
      </div>

    </div>
   )}
   </section>
  )
}

export default Work
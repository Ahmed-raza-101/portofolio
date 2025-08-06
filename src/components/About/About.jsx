import React from "react";
import { Typewriter } from 'react-simple-typewriter';
import Tilt from "react-parallax-tilt";
const About = () =>{
    return(
        <section id="about" className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32 ">
            <div className="flex flex-col-reverse md:flex-row  justify-between items-center">
                <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
                <h1 className="sm:text-5xl md:text-4xl text-3xl font-bold text-white leading-tight">
                    Hi I am
                </h1>
                <h2 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold leading-tight mb-4">
                    Ahmed Raza
                </h2>
                <h3 className="text-xl sm:text-2xl md:text-3xl mb-4 font-semibold text-[#8245ec] leading-tight ">
                    <span className="text-white mr-1">
                        I am a
                    </span>
                  

                   <Typewriter
                      words={['Web Developer', 'Coder', 'AWS Enthusiast', 'MERN Stack Developer']}
                   loop={true}
                    cursor
                    cursorStyle='_'
                      typeSpeed={100}
                   deleteSpeed={50}
                  delaySpeed={2000}
/>


                </h3>
                <p className="text-base sm:text-lg md:text-lg text-gray-300 mt-8 mb-6 font-semi-bold leading-relaxed">I am a fullStack web developer with 1 years experiance in building scalable web application, Skilled in both frontend and backend development. I specialized in the mern stack and other modern technologies to create seamless user experiance and efficiant solutions</p>
            <a target="_blank" rel="noopener noreferrer"  href="https://sg.docworkspace.com/d/sIIzultO5Aq3QmcQG?sa=601.1123" className="inline-block text-xl sm:text-2xl md:text-2xl rounded-full px-3 py-3 mt-7 font-bold cursor-pointer text-white transition duration-300 transform hover:scale-105  "   style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
            }}>DownLoad CV</a>
                </div>
              <div className="md:w-1/2 flex justify-center  md:justify-end">
  <Tilt className="w-48 h-48  sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-[#8245ec] rounded-full"
  tiltMaxAngleX={20}
  tiltMaxAngleY={20}
  transitionSpeed={1000}
  gyroscope={true}
  scale={1.05}
  perspective={1000}
  >
    <img src="/images/hero.jpg" alt="Ahmed Raza" className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]" />
  </Tilt>
</div>
            </div>
        </section>
    )
}
export default About;
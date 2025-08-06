import React, { useRef, useState } from 'react'
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Contact = () => {
  const form = useRef()
  const [isSent,setIsSent] = useState(false);
  const sendEmail = (e) =>{
    e.preventDefault()
    emailjs
    .sendForm(
      "service_2t0jh8p", // service 
      "template_gp19yyp", // template id in template setting
      form.current,
      "M6iP35zhZxHD3gDb2" // public key in Account
    )
     .then(
        () => {
          setIsSent(true);
          form.current.reset(); // Reset form fields after sending
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        },
        (error) => {
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      );
  }
  return (
   <section className='flex justify-center items-center flex-col py-24 px-[12vw] md:px-[8vw] lg:px-[20vw]'>
      {/* Toast Container */}
      <ToastContainer />
    <div className='text-center mb-24 '>
      <h3 className='text-4xl text-white font-bold'>Contact</h3>
      <div className='w-32 h-1 bg-[#8245ec] mx-auto'></div>
      <p className='text-gray-300 text-lg font-semibold mt-2'>I’d love to hear from you—reach out for any opportunities or questions!</p>
    </div>
    {/*Form Section */}
    <div className='bg-[#0d081f] border border-gray-700 rounded-lg mb-6 shadow-lg p-6  w-full max-w-md '>
     <h3 className='text-center text-white font-semibold text-3xl mb-12'>Connect With Me</h3>
     <form ref={form} onSubmit={sendEmail} className='flex flex-col space-y-4'>
      <input type="email" name="user_email" placeholder='Your Email' className='w-full p-2 text-white placeholder:text-white border border-gray-600 focus:outline-none rounded-md focus:shadow-purple-500 ' />
        <input type="text" name="user_name" placeholder='Your Name' className='w-full p-2 text-white placeholder:text-white border border-gray-600 focus:outline-none rounded-md focus:shadow-purple-500 ' />
          <input type="text" name="subject" placeholder='Subject' className='w-full p-2 text-white placeholder:text-white border border-gray-600 focus:outline-none rounded-md focus:shadow-purple-500 ' />
          <textarea name="message" rows="4" placeholder='Message' className='w-full p-2 text-white placeholder:text-white border border-gray-600 focus:outline-none rounded-md focus:shadow-purple-500 '  ></textarea>
          <button type='submit' className='w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-md hover:opacity-90 p-3 '>
          Send
          </button>
     </form>
    </div>
   </section>
  )
}

export default Contact
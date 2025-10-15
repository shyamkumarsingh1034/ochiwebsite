import React from 'react'

function About() {
  return (
    <div  className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black overflow-hidden'>
      
    
      <h1 className='font-["GoldenHeritage-Italic"] text-[4vw] leading-[4.5vw] tracking-tight mb-16'>
        We craft category-defining presentations, brand identities, and digital experiences 
        that drive funding, sales, and market leadership.
      </h1>
       <div className='w-full border-t-[1px] mt-20 border-[#a3c331]'></div>
      
      <div className="w-full p-20  border-zinc-500 text-black  flex flex-col md:flex-row justify-between gap-[18vw] overflow-hidden font-['src/assets/GoldenHeritage-Regular.otf']">
        
        
        <div className="md:w-1/4 mb-8 md:mb-0 mt-0">
          <h2 className="text-lg font-[2vw] ">What you can expect:</h2>
        </div>

        
        <div className="md:w-2/4 space-y-8 space-x-6 leading-[2vw] font-[4vw]">
          <h1 className='text-[1.2vw] tracking-tight font-light'>
            We don’t just make slides. We shape strategy, storytelling, design scalable
            brand systems, and build presentations that make people say: “I want in!”
          </h1>
          <h1 className='text-[1.2vw] tracking-tight font-light'>
            Our clients make the world go round – from deep tech, aerospace and robotics
            to music festivals and Michelin-starred restaurants.
          </h1>
          <h1 className='text-[1.2vw] tracking-tight font-light'>
            Since 2019, we’ve been the go-to partner for Yahoo, Medallia, Uber, Lexus,
            Salience Labs, Trawa and AllThingsGo.
          </h1>
        </div>

        <div className="md:w-1/6 space-y-2 items-end mt-[20vw] ">
          <p className="font-medium">S:</p>
          <ul className="space-y-1 text-[1vw] underline">
            <li><a href="#" className="hover:text-gray-700 transition">Instagram</a></li>
            <li><a href="#" className="hover:text-gray-700 transition">Behance</a></li>
            <li><a href="#" className="hover:text-gray-700 transition">Facebook</a></li>
            <li><a href="#" className="hover:text-gray-700 transition">LinkedIn</a></li>
          </ul>
        </div>

      </div>
      <div className='w-full border-t-[1px] mt-20 border-[#a3c331] p-10 flex gap-10'>
        <div className='w-1/2 '>
       <h1 className='text-6xl'>Our approach:</h1>
       <button className='px-10 py-5 bg-zinc-900 text-white rounded-full mt-10 flex items-center gap-10 uppercase'>Read More
        <div className='w-3 h-3 rounded-full bg-zinc-100'></div>
       </button>
        </div>
        <div className='w-1/2 h-[70vh] bg-[#a3c331] rounded-3xl bg-[url()]'></div>
      </div>
    </div>
  )
}

export default About

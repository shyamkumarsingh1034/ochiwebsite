import { motion } from 'framer-motion';
import React from 'react'
import { FaArrowUpLong } from "react-icons/fa6";
const LandingPage = () => {

  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className=' w-full h-screen bg-zinc-900 pt-1'>
      <div className='textstructure mt-55 px-20'>
        {["we create","eye opening","presentations"].map((item,index)=>{
          return  <div className='masker font-["src/assets/BusinessElegance-Regular.otf"] text-2xl '>
            <div className='w-fit flex overflow-hidden'>
          {index === 1 && (<motion.div initial={{width:0}} animate={{width:"8vw"}} transition={{ease:[0.76, 0, 0.24, 1],duration:1}} d className='w-[8vw] h-[6vw] relative top-[0.4vw] bg-red-500 rounded-md mr-4 '></motion.div>)}
          <h1 className='uppercase text-[8vw] leading-[6.5vw] tracking-tighter font-bold'>{item}</h1>
        </div>
        </div>
        })}
      </div>
    <div className='border-t-[2px] border-zinc-800 mt-20 flex justify-between items-center px-20 py-7'>
  {["For public and private companies", "From the first pitch to IPO"].map((item, index) => (
    <p key={index} className='text-md font-light tracking-tight leading-none'>
      {item}
    </p>
  ))}
  <div className='start flex items-center gap-5'>
    <div className='px-5 py-2 border-[1px] border-zinc-400 rounded-full uppercase font-light text-md hover:bg-zinc-600 '>Start the project</div>
    <div className='w-10 h-10 flex items-center justify-center rounded-full border-[2px] border-zinc-500 hover:bg-zinc-600 '><span className='rotate-[45deg]'><FaArrowUpLong /></span></div>
  </div>
</div>
    </div>
  )
}

export default LandingPage

import { motion } from 'framer-motion'
import React, { useState } from 'react'

function Featured() {
  // <-- define separate hover states for each card
  const [hoverFyde, setHoverFyde] = useState(false);
  const [hoverVise, setHoverVise] = useState(false);

  return (
    <div className='w-full py-10'>
      <div className='w-full px-20 border-b-2 pb-20 border-zinc-700'>
        <h1 className='text-5xl tracking-tight'>Featured projects</h1>
      </div>

      <div className='flex justify-around m-10'>
        <div className='flex items-center mt-10 gap-2 '>
          <div className='w-3 h-3 rounded-full bg-zinc-100'></div>
          <h1 className='text-xl tracking-wide'>SALlENCE LABS</h1>
        </div>
        <div className='flex items-center mt-10 gap-2'>
          <div className='w-3 h-3 rounded-full bg-zinc-100'></div>
          <h1 className='text-xl tracking-wide'>Medallia Experience</h1>
        </div>
      </div>

      <div className='px-20'>
        <div className='cards w-full flex gap-10 '>

          {/* FYDE card - handlers on this wrapper */}
          <div
            onMouseEnter={() => setHoverFyde(true)}
            onMouseLeave={() => setHoverFyde(false)}
            className='cardcontainer w-1/2 h-[75vh] relative'
          >
            <h1 className='absolute z-[9] text-8xl font-semibold leading-none tracking-tighter 
              left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#a3c331] font-["src/assets/BusinessElegance-Regular.otf"] flex overflow-hidden'>
              {"FYDE".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={hoverFyde ? { y: "0%" } : { y: "100%" }}
                  transition={{ ease: [0.83, 0, 0.17, 1], delay: index * 0.08 }}
                  className='inline-block'
                >
                  {item}
                </motion.span>
              ))}
            </h1>

            <div className="card w-full h-full rounded-2xl bg-zinc-100 overflow-hidden">
              <img
                className='w-full h-full object-cover'
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png"
                alt=""
              />
            </div>
          </div>

          {/* VISE card - its own handlers */}
          <div
            onMouseEnter={() => setHoverVise(true)}
            onMouseLeave={() => setHoverVise(false)}
            className='cardcontainer relative w-1/2 h-[75vh] overflow-hidden'
          >
            <div className="card w-full h-full rounded-2xl bg-zinc-100 overflow-hidden ">
              <h1 className='absolute z-[9] text-8xl font-semibold leading-none tracking-tighter 
                left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#a3c331] font-["src/assets/BusinessElegance-Regular.otf"] flex overflow-hidden'>
                {"VISE".split("").map((item, index) => (
                  <motion.span
                    key={index}
                    initial={{ y: "100%" }}
                    animate={hoverVise ? { y: "0%" } : { y: "100%" }}
                    transition={{ ease: [0.83, 0, 0.17, 1], delay: index * 0.08 }}
                    className='inline-block'
                  >
                    {item}
                  </motion.span>
                ))}
              </h1>

              <img
                className='w-full h-full object-cover'
                src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
                alt=""
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Featured;

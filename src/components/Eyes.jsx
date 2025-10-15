import React from 'react'
import { useEffect, useRef, useState } from 'react';
function Eyes() {
    const [rotate, setRotate] = useState(0);

useEffect(() => {
  const handleMouseMove = (e) => {
    const deltaX = e.clientX - window.innerWidth / 2;
    const deltaY = e.clientY - window.innerHeight / 2;
    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    setRotate(angle - 180);
  };

  window.addEventListener("mousemove", handleMouseMove);

 
  return () => window.removeEventListener("mousemove", handleMouseMove);
}, []); 

  return (
    <div  className='w-full h-screen overflow-hidden'>
      <div data-scroll data-scroll-section data-scroll-speed="-.7"  className='relative w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")]'>
      <div className='absolute flex gap-10 top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] '>
      <div className='w-[15vw] h-[15vw] rounded-full bg-zinc-100 items-center justify-center flex'>
        <div className='relative w-2/3 h-2/3 rounded-full bg-zinc-900'>
        <div style={{ transform: `translate(-50%,-50%) rotate(${rotate}deg)` }}className='line absolute w-[40%] h-[2vw]  top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] '>
        <div className='w-10 h-10 rounded-full bg-zinc-100 '>
        </div>
        </div>
        </div>
      </div>
      <div className='w-[15vw] h-[15vw] rounded-full bg-zinc-100 flex items-center justify-center'>
        <div className='w-2/3 h-2/3 rounded-full bg-zinc-900 relative '>
         <div style={{ transform: `translate(-50%,-50%) rotate(${rotate}deg)` }}className='line absolute w-[40%] h-[2vw] top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] '>
        <div className='w-10 h-10 rounded-full bg-zinc-100 '>
        </div>
        </div>
        </div>
      </div>
      </div>
      </div>
    </div>
  )
}

export default Eyes

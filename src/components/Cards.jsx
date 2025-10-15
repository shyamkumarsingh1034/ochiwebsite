import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen bg-zinc-900 flex gap-5 px-32 items-center'> 
      <div className='cardcontainer w-1/2 h-[50vh]'>
      <div className=' card w-full rounded-xl bg-[#004D43] h-full flex items-center justify-center relative'>
        <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
        <button className='absolute px-5 py-2 left-10 bottom-10 border-2 rounded-full'>&copy; 2019–2025</button>
      </div>
      
      </div>
      <div className="cardcontainer w-1/2 h-[50vh] gap-5 flex">
        <div className=' card w-1/2 rounded-xl bg-[#004D43] h-full flex items-center justify-center relative'>
        <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
        <button className='absolute px-5 py-2 left-10 bottom-10 border-2 rounded-full'>&copy; 2019–2025</button>
        </div>
        <div className=' card w-1/2 rounded-xl bg-[#004D43] h-full flex items-center justify-center relative'>
        <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
        <button className='absolute px-5 py-2 left-10 bottom-10 border-2 rounded-full'>&copy; 2019–2025</button>
        </div>
      </div>
    </div>
  )
}

export default Cards

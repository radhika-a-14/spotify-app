import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate = useNavigate()
  return (
    <>
        <div className='w-full  flex justify-between items-center  px-6 py-3 font-semibold '>
        <div className='flex items-center gap-2 text-white '>
        <svg  onClick={()=>navigate(-1)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
</svg>

<svg  onClick={()=>navigate(1)}xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
</svg>

        </div>
      <div className='flex items-center gap-4 '>
      <p className='bg-white text-black text-[15px] px-4 py-1.5 rounded-2xl cursor-pointer'>Explore Premium</p>
      <p className='bg-black py-1.5 px-4 rounded-2xl text-white text-[15px]  cursor-pointer'>Install App</p>
      <p className=' bg-purple-500 text-black w-7 h-7 rounded-full flex item-center justify-center'>D</p>

      </div>
        </div>
        <div className='flex items-center gap-2 mt-3 px-6'>
        <p className='bg-white text-black px-4 py-1 rounded-2xl'>All</p>
        <p className='bg-white  text-black px-4 py-1 rounded-2xl'>Music</p>
        <p className='bg-white  text-black px-4 py-1 rounded-2xl'>podcats</p>

        </div>
    
        
    </>
  )
}

export default Navbar
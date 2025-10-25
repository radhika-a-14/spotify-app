import React from 'react'

const Sidebar = () => {
  return (
    <div className='w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex'>
    <div className='bg-[#121212] h-[15%] rounded flex flex-col justify-around'>
    <div className=' flex items-center gap-3 pl-8 cursor-pointer'>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
</svg>

   <p className='font-bold'>Home</p>
    </div>
    <div className=' flex items-center gap-3 pl-8 cursor-pointer'>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
</svg>

   <p className='font-bold'>search</p>
    </div>
    <div className=' bg-[#121212] h-[85%] rounded'>
     <div className='p-4 flex items-center justify-between'>
        <div className='flex items-center gap-3'>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
</svg>

         <p className='font-semibold'>Your library</p>
        </div>
        <div className='flex items-center gap-3'>
            <img/>
            <img/>
        </div>
     </div>
     <div className='p-4 bg-[#121212] m-2 rounded font-semibold flex flex-col item-start justify-start gap-1 pl-4'>
   <h1>Create your playlist</h1>
   <p className='font-light'> It's easy we will help you</p>
   <button className='px-3 py-1 bg-white text-[15px] text-black rounded-full mt-4'>Create playlist</button>
     </div>
     <div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col item-start justify-start gap-1 pl-4'>
        <h1>Let's findsome podcast to follow</h1>
        <p className='font-light'> we will keep you updated on new episodes</p>
        <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>Browse podcasts</button>
     </div>
    </div>

    </div>
    
    
    </div>
  )
}

export default Sidebar
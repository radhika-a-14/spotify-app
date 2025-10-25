import React ,{useEffect, useRef}from 'react'
import { Route,Routes, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import DisplayHome from './DisplayHome'
import DispalyAlbum from './DispalyAlbum'
import { albumData } from '../assets/assets'
const Display = () => {

  const displayRef = useRef();
  const location = useLocation();
  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum? location.pathname.slice(-1):"";
  const bgColor = albumData[Number(albumId)]?.bgColor|| '#121212';
  useEffect(()=>
{
    if(isAlbum)
    {
        displayRef.current.style.background = `linear-gradient(${bgColor},#121212)`;
    }
    else{
         displayRef.current.style.background =` #121212`;
    }
},[isAlbum,bgColor]);


  return (
   <div ref={displayRef} 
   className='w-[100px] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0 '>
   {/* <Navbar/> */}
  <Routes >
    <Route path='/' element={<DisplayHome/>}/>
    <Route path='/album/:id' element={<DispalyAlbum/>}/>
    
  </Routes>
   </div>
  )
}

export default Display
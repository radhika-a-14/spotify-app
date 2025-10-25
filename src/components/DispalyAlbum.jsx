import React from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'

import { albumData, songsData } from '../assets/assets';

const DispalyAlbum = () => {
      const {id} = useParams();
      const currentData = albumData[id];
       console.log(currentData);
  return (
    <>
        <Navbar/>
        <div className='mt-10 flex gap-8 flex-col md:flex-row md:items-end'>
        {/* <img/> */}
        <div className='flex flex-col'>
            <p>Playlist</p>
            <h2 className='text-5xl font-bold mb-4 md:text-7xl'>{currentData.name}</h2>
            <h4>{currentData.desc}</h4>
            <p className='mt-1'>
                <img/>//spotify logo
                <b>Spotify</b>
                .1324767,7987likes
                .<b>50 songs,</b>
                about 2 hours 30 min
            </p>
        </div>
        </div>
        <div className=' grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
<p><b className='mr-4'>#</b>Title</p>
<p>Album</p>
<p className='hidden sm:block'>Data added</p>
<img/>
</div>
<hr/>
{
    songsData.map((item,index)=>
    (
        <div   key={index} className='grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 item-center text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer'>
            <p className='text-white'>
                <b className='mr-4 text-[#a7a7a7]'>{index+1}</b>
                <img/>
                {item.name}
            </p>
            <p className='text-[15px]'> {currentData.name}</p>
            <p className='text-[15px] hidden sm:block'>5days ago</p>
            <p className='text-[15px] text-center'>{item.duration}</p>
        </div>
    ))
}
    
    </>
  )
}

export default DispalyAlbum
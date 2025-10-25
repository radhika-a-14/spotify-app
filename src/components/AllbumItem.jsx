import React from 'react'
import { useNavigate } from 'react-router-dom'

const AllbumItem = ({name,desc,id}) => {

     const  navigate = useNavigate()
  return (
    <div onClick={()=>navigate(`/album/${id}`)} className='min-w[180px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26}'>
<img/>
<p >{name}</p>
<p>{desc}</p>
    </div>
  )
}

export default AllbumItem
'use client'
import { useRouter } from 'next/navigation';
import React from 'react'

function page() {
  const city = ['Paris','Tokyo','Saran']
  const router = useRouter()
  return (
    <div className='flex justify-center items-center text-white h-full flex-col gap-4 '>
      <div className=' font-bold text-2xl '>
         choose your destination
       </div>
       <div className='flex flex-col gap-4'>
          {city.map((d,index)=>(
            <div key={index} className='font-bold text-2xl flex items-center justify-center rounded-2xl w-[200px] h-[100px] text-black bg-white hover:opacity-[0.5] 
            transition-all' onClick={ ()=> router.push(`/destination/${d}`)}>
              {d}
            </div>
          ))}
       </div>


    </div>
    
  )
}

export default page

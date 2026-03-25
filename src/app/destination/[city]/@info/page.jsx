'use client'
import { useParams } from 'next/navigation'
import React from 'react'

function page({params}) {
    const {city} = useParams()
  return (
    <div className='text-white mt-[100px] w-[50%]'>
      the beautiful city is {city}
    </div>
  )
}

export default page

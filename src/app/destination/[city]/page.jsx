'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import parisImg from "@/assets/paris.avif"
import tokyoImg from "@/assets/tokyo.avif"
import saranImg from "@/assets/saran.avif"
import Image from 'next/image'

function page({params}) {
    // const city = await params.city ---> ye server comp me use karte hai but 'use client' likh denge to kya if we required to use some statehooks
  const {city} = useParams()
  return (
    <div className='text-white mt-[100px] w-[50%]' >
      {city} is the beautiful city
      {
        city == "Paris" && <Image src={parisImg} width={200} height={200} alt='paris'  />
      }
      {
        city == "Tokyo" && <Image src={tokyoImg} width={200} height={200} alt='paris'  />
      }
      {
        city == "Saran" && <Image src={saranImg} width={300} height={300} alt='paris'  />
      }
      
    </div>
  )
}

export default page

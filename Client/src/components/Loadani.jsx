import React from 'react'
import { BiSolidDish } from "react-icons/bi";

const Loadani = () => {
  return (
    <>
    <main className='flex justify-center items-center w-full h-screen font-primary'>
        <h1 className='text-3xl md:text-5xl font-bold text-orange scale'>
          <BiSolidDish  className='animate-bounce'/>
          FoodCourt
          </h1>
    </main>
    </>
  )
}

export default Loadani

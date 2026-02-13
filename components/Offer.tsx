import React from 'react'
import Image from "next/image";
import CountDown from './CountDown';

const Offer = () => {
  return (
    <div className='bg-black h-screen flex flex-col md:flex-row'>
        {/* Text Container */}
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-8 p-6">
        <h1 className="text-white text-5xl font-bold xl:text-6xl">Delicious Burger & French Fry</h1>
        <p className="text-white text-5xl">
            Progressively simpley effective e-toilers Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta laudantium ? Enim?
        </p>
        <CountDown/>
        <button className='bg-red-500 text-white rounded-md py-3 px-6'>Order Now</button>
      </div>
      {/* Image container1 */}
      
      <div className="flex-1 w-full relative">
        <Image src="/offerProduct.png" alt="" fill className='object-contain'></Image>
      </div>
    </div>
  )
}

export default Offer

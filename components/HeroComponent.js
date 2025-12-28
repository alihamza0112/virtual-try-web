import Link from 'next/link'
import React from 'react'

function HeroComponent({heading,description,buttonText}) {
  return (
    <div className="flex flex-col bg-cover" style={{backgroundImage: 'url(/background1.jpg)'}}>
        <div className=" p-2 mx-10 md:p-10 md:mx-10 max-w-3xl tracking-widest">
        <h1 className="text-3xl md:text-6xl  font-bold text-[#F36B22]">{heading}</h1>
        <p className=" py-10 text-1xl md:text-3xl text-justify text-[#F36B22]">{description}</p>
        <Link href="/Contact">
        <div>
        <button  className="bg-[#F36B22] transition ease-in-out delay-150  hover:-translate-y-1   duration-300  hover:bg-[#FF7525] text-white font-bold py-3 px-4 rounded-none">{buttonText}</button>
        </div>
        </Link>
        
    </div>
    </div>
  
  )
}

export default HeroComponent
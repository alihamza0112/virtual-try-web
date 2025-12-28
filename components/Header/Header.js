import React from 'react'
import HeaderItemLeft from './HeaderItemLeft'
import HeaderItemRight from './HeaderItemRight'
import { ClockIcon } from '@heroicons/react/solid'

function Header() {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center   h-14
    bg-gradient-to-r from-[#8021a3] to-[#000000] text-white font-weight-bold
    tracking-widest
    ">
    <div className="flex flex-grow justify-evenly max-w-2xl">
       {/* <HeaderItemLeft phoneNo="+92 303 8126439" /> */}
       <HeaderItemLeft websiteName="info@virtualtry.shop"/>
       
    </div>

    <div className="flex flex-grow justify-evenly max-w-2xl">
      <HeaderItemRight Icon = {ClockIcon} dateTime="Mon - Fri: 8:00am - 7:00pm"/>
    </div>

    

</header>
  )
}

export default Header
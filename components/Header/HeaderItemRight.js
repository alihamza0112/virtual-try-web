import React from 'react'

function HeaderItemRight({Icon, dateTime}) {
  return (
    <div className="flex whitespace-nowrap items-center hover:text-white text-gray-300 cursor-pointer">
        {/* <Icon className="h-5"/> */}
        <p className="px-2">Experience Everything Before You Buy</p>
    </div>
  )
}

export default HeaderItemRight
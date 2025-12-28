import React from 'react'

function HeaderItemLeft({phoneNo, websiteName}) {
  return (
    <div className="flex items-center">
      <h4 className="cursor-pointer">{phoneNo}</h4>
      <h4 className="cursor-pointer">{websiteName}</h4>
    </div>
  )
}

export default HeaderItemLeft
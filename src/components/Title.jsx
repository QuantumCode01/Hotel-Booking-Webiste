import React from 'react'

export default function Title({title,subtitle,font,color}) {
  return (
    <div className='max-w-[696px] '>
      <h1 className={`text-[40px] font-medium text-${ color || '#252525'}  ${font || "font-playfair"}`}>{title}</h1>
      <p className={`text-base font-normal text-[#6B7280E5] `}>{subtitle}</p>
    </div>
  )
}

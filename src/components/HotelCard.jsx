import React from 'react'
import { assets } from '../assets/assets'
export default function HotelCard({room,index,font}) {
  return (
    <div key={room._id} className='shadow-md rounded-[12px] ' >
      <img src={room.images[0]} alt="image" className='rounded-t-[12px]' />
      <div className='flex flex-col g-6 px-4 py-6 '>
        <div className='flex justify-between mb-1'>
             <p className={`${font || "font-playfair"} text-xl font-medium`}>{room.hotel.name}</p>
              <div className='flex items-center gap-1'>
                <img src={assets.starIconFilled} alt="start-rating" className='w-[14px] h-[14px]'/>
                <span className='text-sm'>4.9</span>
              </div>
        </div>
        <div className='flex gap-[4px] mb-3'>
            <img src={assets.locationIcon} alt="location-icon" />
            <span className='text-sm font-medium text-[#6B7280E3]'>{room.hotel.address}</span>
        </div>
        <div className='flex justify-between'>
            <div className='text-[#6B7280B2] text-sm font-medium'>
                <span className='text-xl  text-[#1F2937]'>${room.pricePerNight}</span>/night
            </div>
            <div>
                <button className='border rounded-[4px] border-[#D9D9D9] px-2 py-1'>View Details</button>
            </div>
        </div>
      </div>
    </div>
  )
}

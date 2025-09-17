import React from 'react'
import HotelCard from './HotelCard'
import Title from './Title'
import { roomsDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
export default function Featuredsection() {
  const navigate=useNavigate();
  return (
    <div className='flex justify-center py-20 flex-col w-full'>
      <div className='w-full flex justify-center text-center'>
       <Title title="Featured Hotels" subtitle="Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences" />
      </div>

        
        <div className='flex md:flex-row flex-col  max-w-[1200px] gap-6 justify-center mx-auto mt-15 px-3 md:px-0'>
            {
              roomsDummyData.map((room,index)=>(
                       <HotelCard  room={room} key={room._id} index={index} />
              ))
            }
        </div>
        <button onClick={()=>{navigate('/room'); scrollTo(0,0)}} className='border border-[#D9D9D9] shadow-[0px_2px_4px_0px_#0000000D] rounded-[4px] text-[14px] text-[#6B7280] fomnt-medium py-[10px] px-[18px] w-fit mx-auto mt-[64px] cursor-pointer'>View All Hotels</button>
    </div>
  )
}

import React from 'react'
import Title from './Title'
import { useNavigate } from 'react-router-dom'
import { testimonials } from '../assets/assets'
import Testimonialcard from './Testimonialcard'
export default function Guesttestimonials() {
      const navigate=useNavigate();
  return (
     <div className='flex justify-center py-20 flex-col w-full'>
          <div className='w-full flex justify-center text-center'>
           <Title title="What Our Guests Say" subtitle="Discover why discerning travelers choose QuickStay for their luxury accommodations around the world." />
          </div>
    
            
            <div className='flex md:flex-row flex-col  max-w-[1200px] gap-6 justify-center mx-auto mt-15 px-3 md:px-0'>
                {
                  testimonials.map((item,index)=>(
                           <Testimonialcard  item={item} key={item._id} index={index} />
                  ))
                }
            </div>
        
        </div>
  )
}

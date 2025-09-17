import React from 'react'
import { assets } from '../assets/assets'
export default function Testimonialcard({item,index}) {
  const renderStars = (rating) => {
  const stars = [];
  for (let i = 0; i < rating; i++) {
    stars.push(
    <img
        key={i}
        src={assets.starIconFilled}
        alt="star"
        className="w-4 h-4 mx-0.5 inline-block"
      />); // Make sure this is using an actual star emoji or icon
  }
  return stars;
};

  return (
    <div>
     <figure className="flex flex-col p-8 bg-white shadow-[0px_0px_4px_2px_#4040400D]
 border-gray-200  rounded-[12px]  dark:bg-gray-800 dark:border-gray-700">
  
   <figcaption className="flex ">
    <img className="rounded-full w-9 h-9" src={item.image} alt="profile picture" />
    <div className="space-y-0.5 font-medium dark:text-white text-left rtl:text-right ms-3">
      <div>{item.name}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400 ">{item.address}</div>
    </div>
  </figcaption>  
  <div className='flex'>{renderStars(item.rating)}</div>

  
  <blockquote className="max-w-2xl mx-auto  text-gray-500  dark:text-gray-400">
    <p className="mt-4 h-[90px]">{item.review}</p>
  </blockquote>
   
</figure>

    </div>
  )
}

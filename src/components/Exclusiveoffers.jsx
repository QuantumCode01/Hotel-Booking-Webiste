import React from 'react'
import { assets } from '../assets/assets'
import Title from './Title'

import { exclusiveOffers } from '../assets/assets'
export default function Exclusiveoffers() {
  return (
    <div className='flex justify-center py-20 flex-col max-w-[1200px] mx-auto'>
        <div className='flex flex-col md:flex-row justify-between items-center '>
            <Title title="Exclusive Offers" subtitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories." />
            <button className='flex justify-between items-center w-[126px]'>View All Ofers 
                <span><img src={assets.arrowIcon} alt="arrowicon" /></span>
            </button>
        </div>
            
        <div className='flex md:flex-row flex-col  max-w-[1200px] gap-6 justify-center mx-auto mt-15 px-3 md:px-0'>
                {exclusiveOffers.map((offer,index)=>(
                      <div key={offer._id} className="relative rounded-xl overflow-hidden shadow-lg w-[300px] md:w-[480px] h-[234px] text-white">

                              <img src={offer.image} alt="Beach" className="w-full h-full object-cover"/>


                              <div className="absolute inset-0 bg-opacity-0 flex flex-col gap-[26px] p-5">
                                

                                <div className="bg-white text-black text-sm font-semibold px-3 py-1 rounded-full w-fit">
                                  {offer.priceOff}% OFF
                                </div>
                                

                                <div>
                                  <h2 className={`text-xl font-semibold mb-1 font-playfair`}>{offer.title}</h2>
                                  <p className="text-sm mb-1 h-[40px]">{offer.description}</p>
                                  <p className="text-xs text-gray-200">Expires {offer.expiryDate}</p>
                                </div>


                                <div>
                                  <a href="#" className="inline-flex items-center text-white font-medium  justify-between hover:underline w-[110px]">
                                    View Offers
                                    <span><img src={assets.arrow_icon_white} alt="" /></span>
                                  </a>
                                </div>
                              </div>
                            </div>

                ))  }
        </div>
    
    </div>
  )
}

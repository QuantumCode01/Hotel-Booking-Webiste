import React from 'react'
import Title from '../components/Title'
import { assets, userBookingsDummyData } from '../assets/assets'


function MyBookings() {
  return (
       <div className='  mt-[100px] class="flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 bg-no-repeat bg-cover bg-center h-screen"'>
          <div className=''>
            <Title title="Hotel Rooms" subtitle="Easily Manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks" />        
          </div>
           <div className="max-w-8xl  py-10">
                {/* Title */}
                
          
                {/* Table Head */}
                <div className="grid grid-cols-[40%_40%_20%] gap-4 mt-8 text-sm font-semibold text-gray-700">
                  <p>Hotels</p>
                  <p>Date & Timings</p>
                  <p>Payment</p>
                </div>
                <hr className="my-2" />
          
                {/* Booking List */}
                <div className="space-y-6">
                  {userBookingsDummyData.map((booking) => (
                    <div
                      key={booking._id}
                      className="grid grid-cols-[40%_40%_20%] gap-4 items-center border-b pb-4"
                    >
                      {/* Hotels Column */}
                      <div className="flex gap-4">
                        <img
                          src={booking.room.images[0]}
                          alt={booking.name}
                          className="w-28 h-20 object-cover rounded-md"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            {booking.room.hotel.name}{' '}
                            <span className="text-gray-500 text-sm">
                              ({booking.room.roomType})
                            </span>
                          </p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                                <img
                                    src={assets.locationIcon}
                                    alt=""
                                    className="w-4 h-4"
                                />
                                {booking.hotel.city}
                                </p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                                <img
                                    src={assets.guestsIcon}
                                    alt=""
                                    className="w-4 h-4"
                                />  <span>Guests: {booking.guests}</span>
                          </p>
                          <p className="text-sm font-semibold text-gray-800">
                            Total: ${booking.totalPrice}
                          </p>
                        </div>
                      </div>
          
                      {/* Date & Timings Column */}
                      <div className='flex gap-20'>
                        <p className="text-sm text-gray-800">
                          <span className="font-semibold">Check-In:</span><br />{' '}
                          <span className='text-gray-500'>{new Date(booking.checkInDate).toDateString()}</span>
                        </p>
                        <p className="text-sm text-gray-800">
                          <span className="font-semibold">Check-Out:</span><br />{' '}
                          <span className='text-gray-500'>{new Date(booking.checkOutDate).toDateString()}</span>
                        </p>
                      </div>
          
                      {/* Payment Column */}
                      <div className="flex flex-col items-start">
                        {booking.isPaid ? (
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                            <span className="text-green-600 font-medium">Paid</span>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                              <span className="text-red-600 font-medium">Unpaid</span>
                            </div>
                            <button className="mt-2 px-4 py-1 text-sm bg-white  text-black border-1 hover:bg-black hover:text-white rounded-full">
                              Pay now
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                </div>
    
         
        </div>
  )
}

export default MyBookings

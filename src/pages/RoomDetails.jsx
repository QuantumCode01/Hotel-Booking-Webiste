import React from "react";
import  { useEffect, useState } from "react";
import { assets,roomsDummyData,roomCommonData } from "../assets/assets"; // adjust according to your path
import { useParams } from "react-router-dom";


export default function RoomDetails() {
  const { id } = useParams(); // Step 1: Get ID from URL
  const [room, setRoom] = useState(null); // Step 3: Store room data
  const [mainImage, setMainImage] = useState(""); // Step 4: Store main image

  useEffect(() => {
    // Step 2: Find room by id
    const foundRoom = roomsDummyData.find((r) => r._id === id);
    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom.images[0]); // Default main image
    }
  }, [id]);

  if (!room) {
    return <p className="text-center mt-10">Room not found</p>;
  }

   const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    const formData = new FormData(e.target);
    const checkIn = formData.get("checkIn");
    const checkOut = formData.get("checkOut");
    const guests = formData.get("guests");

    console.log({ checkIn, checkOut, guests });
    // 📝 do your availability check / API call here
  };
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 mt-[100px]">
      {/* Title and discount */}
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-playfair font-normal text-gray-800">
        {room.hotel.name}
          <span className="text-sm text-gray-500 font-medium">
          ( {room.roomType})
          </span>
        </h1>
        <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
          20% OFF
        </span>
      </div>

      {/* Reviews */}
      <div className="flex items-center gap-2 mt-2">
        <div className="flex text-orange-400">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <img
                key={i}
                src={assets.starIconFilled}
                alt="star"
                className="w-4 h-4"
              />
            ))}
        </div>
        <span className="text-sm text-gray-700">200+ reviews</span>
      </div>

      {/* Location */}
      <p className="flex items-center text-gray-500 text-sm mt-1">
        <img
          src={assets.locationIcon}
          alt="location"
          className="inline-block mr-1"
        />
        Los Angeles, California, USA
      </p>

      {/* Image Gallery */}
      <div className="grid grid-cols-2 gap-4 mt-6 mb-6">
        <div >
          <img
            src={mainImage}
            alt="Main Room"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          
           {room.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Room ${idx + 1}`}
            className={`w-full h-full object-cover rounded-lg `}
            onClick={() => setMainImage(img)}
          />
        ))}
        </div>
      </div>
<div className="flex items-center justify-between mt-4">
  {/* Description on left */}
  <p className="text-lg text-gray-700">
    Experience Luxury Like Never Before
  </p>

  {/* Price on right */}
  <p className="text-2xl font-semibold text-gray-800">
    $299 <span className="text-lg text-gray-600">/day</span>
  </p>
</div>


      {/* Facilities */}
      <div className="flex gap-3 mt-4">
        <span className="px-3 py-1 bg-gray-100 text-sm rounded-lg flex items-center">
          <img
            src={assets.freeWifiIcon}
            alt="wifi"
            className="inline-block mr-2"
          />
          free wifi
        </span>
        <span className="px-3 py-1 bg-gray-100 text-sm rounded-lg flex items-center">
          <img
            src={assets.freeBreakfastIcon}
            alt="breakfast"
            className="inline-block mr-2"
          />
          free breakfast
        </span>
        <span className="px-3 py-1 bg-gray-100 text-sm rounded-lg flex items-center">
          <img
            src={assets.roomServiceIcon}
            alt="room service"
            className="inline-block mr-2"
          />
          room service
        </span>
      </div>

      {/* Booking Form */}
      <form onSubmit={handleSubmit}>
        <div className="bg-white shadow-[0px_0px_25.9px_0px_#00000026] rounded-xl flex items-center justify-between p-6 mt-10">
          <div className="flex gap-6">
            {/* Check-In */}
            <div className="pr-6 border-r border-gray-300">
              <label className="text-xs text-gray-500 block mb-1" htmlFor="checkIn">
                Check-In
                </label>
              <input
                type="date"
                id="checkIn"
                name="checkIn"
                className="text-gray-800 focus:outline-none"
                required
              />
            </div>

            {/* Check-Out */}
            <div className="pr-6 border-r border-gray-300">
              <label className="text-xs text-gray-500 block mb-1" htmlFor="checkOut">
                Check-Out
              </label>
              <input
                type="date"
                id="checkOut"
                name="checkOut"
                className="text-gray-800 focus:outline-none"
                required
              />
            </div>

            {/* Guests */}
            <div>
              <label className="text-xs text-gray-500 block mb-1" htmlFor="guests">
               Guests
              </label>
              <input
                type="number"
                id="guests"
                name="guests"
                defaultValue={2}
                min={1}
                className="text-gray-800 w-16 focus:outline-none"
              />
            </div>
          </div>

          <button  type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow w-[25%]">
            Check Availability
          </button>
        </div>
      </form>

       
<div className="space-y-6 mt-[50px]">
  {roomCommonData.map((item, idx) => (
    <div key={idx} className="flex items-start gap-4">
      <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain flex-shrink-0" />
      <div>
        <p className="font-semibold text-gray-900">{item.title}</p>
        <p className="text-gray-600 text-sm">{item.description}</p>
      </div>
    </div>
  ))}
</div>

    <div className="max-w-5xl mx-auto py-10">
      {/* Title */}
      <h1 className="text-3xl font-bold">My Bookings</h1>
      <p className="text-gray-600 mt-2">
        Easily manage your past, current, and upcoming hotel reservations in one
        place. Plan your trips seamlessly with just a few clicks
      </p>

      {/* Table Head */}
      <div className="grid grid-cols-3 gap-4 mt-8 text-sm font-semibold text-gray-700">
        <p>Hotels</p>
        <p>Date & Timings</p>
        <p>Payment</p>
      </div>
      <hr className="my-2" />

      {/* Booking List */}
      <div className="space-y-6">
        {roomCommonData.map((booking, idx) => (
          <div
            key={idx}
            className="grid grid-cols-3 gap-4 items-center border-b pb-4"
          >
            {/* Hotels Column */}
            <div className="flex gap-4">
              <img
                src={booking.image}
                alt={booking.name}
                className="w-28 h-20 object-cover rounded-md"
              />
              <div>
                <p className="font-semibold text-gray-900">
                  {booking.name}{' '}
                  <span className="text-gray-500 text-sm">
                    ({booking.bedType})
                  </span>
                </p>
                <p className="text-sm text-gray-500">{booking.location}</p>
                <p className="text-sm text-gray-500">
                  Guests: {booking.guests}
                </p>
                <p className="text-sm font-semibold text-gray-800">
                  Total: {booking.total}
                </p>
              </div>
            </div>

            {/* Date & Timings Column */}
            <div>
              <p className="text-sm text-gray-800">
                <span className="font-semibold">Check-In:</span>{' '}
                {booking.checkIn}
              </p>
              <p className="text-sm text-gray-800">
                <span className="font-semibold">Check-Out:</span>{' '}
                {booking.checkOut}
              </p>
            </div>

            {/* Payment Column */}
            <div className="flex flex-col items-start">
              {booking.status === 'Paid' ? (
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
                  <button className="mt-2 px-4 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-full">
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
  );
}

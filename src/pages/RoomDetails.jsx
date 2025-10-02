import React from "react";
import  { useEffect, useState } from "react";
import { assets,roomsDummyData,roomCommonData } from "../assets/assets"; // adjust according to your path
import { useParams } from "react-router-dom";
import { useSearch } from "../context/SearchContext";



export default function RoomDetails() {
  const { setSearchData } = useSearch();
  const { id } = useParams();
  const { searchData, bookings, addBooking } = useSearch();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [status, setStatus] = useState(null); // available / not-available / booked

  useEffect(() => {
    const foundRoom = roomsDummyData.find((r) => r._id === id);
    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom.images[0]);
    }
  }, [id]);

  if (!room) {
    return <p className="text-center mt-10">Room not found</p>;
  }

  // 🔹 Helper to check overlapping dates
  const isOverlapping = (start1, end1, start2, end2) => {
    return !(end1 < start2 || start1 > end2);
  };

  const handleCheckAvailability = (e) => {
    e.preventDefault();

    const selectedIn = new Date(searchData.checkIn);
    const selectedOut = new Date(searchData.checkOut);

    let available = true;

    for (let booking of bookings) {
      if (booking.roomId === id) {
        const bookedIn = new Date(booking.checkIn);
        const bookedOut = new Date(booking.checkOut);
        if (isOverlapping(selectedIn, selectedOut, bookedIn, bookedOut)) {
          available = false;
          break;
        }
      }
    }

    setStatus(available ? "available" : "not-available");
  };

  const handleBook = () => {
    addBooking({
      roomId: id,
      checkIn: searchData.checkIn,
      checkOut: searchData.checkOut,
      guests: searchData.guests,
    });
    setStatus("booked");
  };

  
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 mt-[100px]">
      {/* Title and discount */}
       <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-playfair font-normal text-gray-800">
          {room.hotel.name}
          <span className="text-sm sm:text-sm text-gray-500 font-medium">
            ( {room.roomType})
          </span>
        </h1>
        <span className="inline w-auto max-w-max bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full mt-2 sm:mt-0">
  20% OFF
</span>

      </div>

      {/* Reviews */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-2 text-sm text-gray-700">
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
        <span className="sm:ml-2">200+ reviews</span>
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
     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 mb-6">
    <div>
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
          className="w-full h-full object-cover rounded-lg cursor-pointer"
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
      <form onSubmit={handleCheckAvailability}>
  <div className="bg-white shadow-[0px_0px_25.9px_0px_#00000026] rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between p-6 mt-10 gap-4 md:gap-6">
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full md:w-auto">
      {/* Check-In */}
      <div className="flex flex-col pr-0 md:pr-6 border-none md:border-r border-gray-300 w-full md:w-auto">
        <label className="text-xs text-gray-500 block mb-1" htmlFor="checkIn">
          Check-In
        </label>
        <input
          type="date"
          id="checkIn"
          name="checkIn"
          value={searchData.checkIn}
          onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
          className="text-gray-800 focus:outline-none w-full md:w-auto"
          required
        />
      </div>

      {/* Check-Out */}
      <div className="flex flex-col pr-0 md:pr-6 border-none md:border-r border-gray-300 w-full md:w-auto">
        <label className="text-xs text-gray-500 block mb-1" htmlFor="checkOut">
          Check-Out
        </label>
        <input
          type="date"
          id="checkOut"
          name="checkOut"
          value={searchData.checkOut}
          onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
          className="text-gray-800 focus:outline-none w-full md:w-auto"
          required
        />
      </div>

      {/* Guests */}
      <div className="flex flex-col w-full md:w-auto">
        <label className="text-xs text-gray-500 block mb-1" htmlFor="guests">
          Guests
        </label>
        <input
          type="number"
          id="guests"
          name="guests"
          value={searchData.guests}
          onChange={(e) => setSearchData({ ...searchData, guests: e.target.value })}
          defaultValue={2}
          min={1}
          className="text-gray-800 w-full md:w-16 focus:outline-none"
        />
      </div>
    </div>

    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow w-full md:w-[25%]"
    >
      Check Availability
    </button>
  </div>
</form>


      <div className="mt-6">
        {status === "available" && (
          <div className="text-green-600 font-semibold">
            ✅ Room is available!
            <button
              onClick={handleBook}
              className="ml-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow"
            >
              Book Now
            </button>
          </div>
        )}
        {status === "not-available" && (
          <div className="text-red-600 font-semibold">❌ Not available for selected dates</div>
        )}
        {status === "booked" && (
          <div className="text-blue-600 font-semibold">🎉 Booking Confirmed!</div>
        )}
      </div>
       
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
          </div>
  );
}

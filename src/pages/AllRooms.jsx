import React, { useState } from 'react';
import Title from '../components/Title';
import { assets, roomsDummyData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

export default function AllRooms() {
  const [selectedRoomTypes, setSelectedRoomTypes] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [sortOrder, setSortOrder] = useState('');
  const navigate = useNavigate();
  const handleRoomTypeChange = (type) => {
    setSelectedRoomTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handlePriceRangeChange = (range) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };

  const handleSortChange = (order) => {
    setSortOrder(order === sortOrder ? '' : order);
  };

  // Filter logic
  let filteredRooms = roomsDummyData.filter((room) => {
    const matchRoomType =
      selectedRoomTypes.length === 0 || selectedRoomTypes.includes(room.roomType);

    const matchPrice =
      selectedPriceRanges.length === 0 ||
      selectedPriceRanges.some((range) => {
        if (range === '0-249') return room.pricePerNight >= 0 && room.pricePerNight <= 249;
        if (range === '250-400') return room.pricePerNight >= 250 && room.pricePerNight <= 400;
        if (range === '401-600') return room.pricePerNight >= 401 && room.pricePerNight <= 600;
        return true;
      });

    return matchRoomType && matchPrice;
  });

  // Sort logic
  if (sortOrder === 'low-high') {
    filteredRooms.sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (sortOrder === 'high-low') {
    filteredRooms.sort((a, b) => b.pricePerNight - a.pricePerNight);
  }

  return (
    <div className=' grid  grid-cols-1 lg:grid-cols-[70%_30%] mt-[100px] class="flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 bg-no-repeat bg-cover bg-center h-screen"'>
      <div className=''>
        <Title title="Hotel Rooms" subtitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories." />
        <div>
          {filteredRooms.map((room, index) => (
            <div key={index} class=" border-b-2 border-[#6B72804D]  p-8 pl-0 max-w-2xl mr-auto grid-cols-1 lg:grid-cols-[40%_60%] gap-4 flex lg:flex-row flex-col">
               <div
            className="overflow-hidden rounded-lg w-[100%] cursor-pointer"
            onClick={() => navigate(`/room/${room._id}`)}
          >
            <img
              src={room.images[0]}
              alt="Hotel Room"
              className="object-cover rounded-lg h-full w-[100%]"
            />
          </div>

              <div class="flex flex-col justify-between w-[100%]">
                <div className='flex flex-col gap-[13px]'>
                  <p class="text-sm font-medium text-gray-500">{room.hotel.city}</p>
                  <h2 class="text-[26px] font-normal font-playfair text-gray-800">{room.hotel.name}</h2>
                  <div class="flex items-center gap-1 mt-1 text-orange-400">
                    <span class="ml-2 text-sm text-black inline-block ">
                      <img className='inline-block mr-3' src={assets.starIconFilled} alt="" />200+ reviews
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1  flex items-center">
                    <span className='inline-block mr-2'><img src={assets.locationIcon} alt="locationfilled" /></span>Los Angeles, California, USA</p>
                </div>

                <div class="flex gap-2 mt-3">
                  <span class="px-2 py-1 bg-[#F0F0F7] text-sm  rounded-[8px] flex items-center size-fit h-[36px]"><img className='inline-block mr-2' src={assets.freeWifiIcon} alt="" /> free wifi</span>
                  <span class="px-2 py-1 bg-[#F0F0F7] text-sm   rounded-[8px] size-fit h-[36px] flex items-center"><img className='inline-block mr-2' src={assets.freeBreakfastIcon} alt="" /> free breakfast</span>
                  <span class="px-2 py-1 bg-[#F0F0F7] text-sm  rounded-[8px] size-fit h-[36px] flex items-center"><img className='inline-block mr-2' src={assets.roomServiceIcon} alt="" />room service</span>
                </div>

                <p class="text-lg font-semibold text-gray-800 mt-3">$ {room.pricePerNight} <span class="text-[20px] ">/day</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar Filters - unchanged structure */}
      <div className=''>
        <div class="w-64 p-5 border border-gray-300 rounded shadow-sm text-sm">
          <div class="flex justify-between items-center mb-4">
            <h2 class="font-semibold text-gray-800">FILTERS</h2>
            <button class="text-xs text-[#00000066] hover:underline"
              onClick={() => {
                setSelectedRoomTypes([]);
                setSelectedPriceRanges([]);
                setSortOrder('');
              }}>
              CLEAR
            </button>
          </div>

          <div class="mb-4">
            <h3 class="font-medium text-gray-700 mb-2">Popular filters</h3>
            <div class="space-y-2">
              {['Single Bed', 'Family Suite', 'Double Bed', 'Luxury Room'].map((type) => (
                <label key={type} class="flex items-center gap-2 text-[#00000066]">
                  <input
                    type="checkbox"
                    class="accent-gray-800"
                    checked={selectedRoomTypes.includes(type)}
                    onChange={() => handleRoomTypeChange(type)}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <div class="mb-4">
            <h3 class="font-medium text-gray-700 mb-2">Price</h3>
            <div class="space-y-2">
              {[
                { label: '$0 to $249', value: '0-249' },
                { label: '$250 to $400', value: '250-400' },
                { label: '$401 to $600', value: '401-600' }
              ].map((range) => (
                <label key={range.value} class="flex items-center gap-2 text-[#00000066]">
                  <input
                    type="checkbox"
                    class="accent-gray-800"
                    checked={selectedPriceRanges.includes(range.value)}
                    onChange={() => handlePriceRangeChange(range.value)}
                  />
                  {range.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 class="font-medium text-gray-700 mb-2">Sort By</h3>
            <div class="space-y-2">
              <label class="flex items-center gap-2 text-[#00000066]">
                <input
                  type="checkbox"
                  class="accent-gray-800"
                  checked={sortOrder === 'low-high'}
                  onChange={() => handleSortChange('low-high')}
                /> Price Low to High
              </label>
              <label class="flex items-center gap-2 text-[#00000066]">
                <input
                  type="checkbox"
                  class="accent-gray-800"
                  checked={sortOrder === 'high-low'}
                  onChange={() => handleSortChange('high-low')}
                /> Price High to Low
              </label>
              <label class="flex items-center gap-2 text-[#00000066]">
                <input type="checkbox" class="accent-gray-800" /> Newest First
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react'
import Navbar from './components/Navbar'
import './App.css'
import { useLocation } from 'react-router-dom'
import { Routes,Route } from 'react-router-dom'

import Footer from './components/Footer'
import Home from './pages/Home'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import MyBookings from './pages/MyBookings'
import { SearchProvider } from "./context/SearchContext";
export default function App() {
   const location = useLocation().pathname.includes("owner");

  return (
     <SearchProvider>
    <div>
      {/* short-circuit evaluation  if first condition is true than only value after && executes else not; */}

      {!location && <Navbar />}
     <Routes>
      <Route path="/" element={ <Home /> }/>
      <Route path="/room" element={ <AllRooms /> }/>
      <Route path="/room/:id" element={ <RoomDetails /> }/>
      <Route path="/my-booking" element={ <MyBookings /> }/>
    </Routes>
    <Footer/>
      
    </div>
    </SearchProvider>
  );

}

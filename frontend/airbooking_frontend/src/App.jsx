import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import FlightCreate from './pages/FlightCreate'
import FlightList from './pages/FlightList'
import FlightDetail from './pages/FlightDetail'
import FlightUpdate from './pages/FlightUpdate'
import BookingCreate from './pages/BookingCreate'
import BookingList from './pages/BookingList'
import BookingDetail from './pages/BookingDetail'
import BookingUpdate from './pages/BookingUpdate'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register></Register>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>

        <Route path='/flight-create' element={<FlightCreate></FlightCreate>}></Route>
        <Route path='/flight-list' element={<FlightList></FlightList>}></Route>
        <Route path='/flight-detail/:id/' element={<FlightDetail></FlightDetail>}></Route>
        <Route path='/flight-update/:id/' element={<FlightUpdate></FlightUpdate>}></Route>

        <Route path='/booking-create' element={<BookingCreate></BookingCreate>}></Route>
        <Route path='/booking-list' element={<BookingList></BookingList>}></Route>
        <Route path='/booking-detail/:id/' element={<BookingDetail></BookingDetail>}></Route>
        <Route path='/booking-update/:id/' element={<BookingUpdate></BookingUpdate>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
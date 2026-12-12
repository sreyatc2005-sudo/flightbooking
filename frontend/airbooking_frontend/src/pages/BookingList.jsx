import React, { useEffect, useState } from 'react'
import { BookingDeleteApi, BookingListApi } from '../services/api'
import { Link } from 'react-router-dom'

function BookingList() {
    const[booking,setBooking]=useState()
    
    useEffect(()=>{getAllBookings()},[])

    async function getAllBookings(){
        let response=await BookingListApi()
        if(response.status>=200 && response.status<300){
            setBooking(response.data)
        }
        else{
            console.log(response);
            
        }
    }

    async function handleDeleteButtonApi(id){
        let response=await BookingDeleteApi(id)
        if(response.status>=200 && response.status<300){
            getAllBookings()
        }
        else{
            console.log(response);
            
        }
    }
  return (
    <div>
        {booking&&booking.map((b)=>(
            <div>
                <p>{b.booking_reference}</p>
                <p>{b.seats}</p>
                <p>{b.total_price}</p>
                <p>{b.payment_status}</p>
                <p>{b.booking_status}</p>
                <p>{b.flight}</p>

                <Link to={`/booking-detail/${b.id}`}>Detail</Link>
                <Link to={`/booking-update/${b.id}`}>Update</Link>
                <button onClick={()=>handleDeleteButtonApi(b.id)}>Delete</button>
                <hr />
            </div>
        ))}

    </div>
  )
}

export default BookingList
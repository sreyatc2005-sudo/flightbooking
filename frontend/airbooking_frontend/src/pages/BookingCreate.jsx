import React, { useState } from 'react'
import { BookingCreateApi } from '../services/api';
import { useNavigate } from 'react-router-dom';

function BookingCreate() {

    var payment_status=[
        ['pending', 'Pending'],
        ['paid', 'Paid'],
        ['failed', 'Failed']
    ]

    var booking_status=[
        ['confirmed', 'Confirmed'],
        ['cancelled', 'Cancelled']
    ]

    let redirect=useNavigate()
     const [booking,setBooking]=useState(
        {
            "booking_reference": "",
            "seats": 3,
            "total_price": "",
            "payment_status": "",
            "booking_status": "",
            "flight": 0
        }
     )

     async function handleSubmit(event){
        event.preventDefault()
        console.log(booking);

        let response=await BookingCreateApi(booking)

        if(response.status >=200 && response.status <300){
            console.log(response.data);
            redirect("/flight-list")

            
        }
    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>

            <div>
                <label htmlFor="">enter booking_reference</label>
                <input type="text" 
                onChange={(b)=>setBooking({...booking,booking_reference:b.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">seats</label>
                <input type="text" 
                onChange={(b)=>setBooking({...booking,seats:b.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">total_price</label>
                <input type="text" 
                onChange={(b)=>setBooking({...booking,total_price:b.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">payment_status</label>
                <select
                onChange={(b)=>setBooking({...booking,payment_status:b.target.value})}
                name="" id="">
                    {payment_status.map((p)=>(
                        <option value={p[0]}>{p[1]}</option>

                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="">booking_status</label>
                <select
                onChange={(b)=>setBooking({...booking,booking_status:b.target.value})}
                name="" id="">
                    {booking_status.map((s)=>(
                        <option value={s[0]}>{s[1]}</option>

                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="">flight</label>
                <input type="text" 
                onChange={(b)=>setBooking({...booking,flight:b.target.value})}
                />
            </div>



            <button type='submit'>submit</button>
        </form>
    </div>
  )
}

export default BookingCreate
import React from 'react'
import { BookingDetailApi } from '../services/api'

function BookingUpdate() {

    let { id } = useParams()
    useEffect(()=>{getBookingDetail()},[])

     let payment_status=[
        ['pending', 'Pending'],
        ['paid', 'Paid'],
        ['failed', 'Failed']
    ]

    let booking_status=[
        ['confirmed', 'Confirmed'],
        ['cancelled', 'Cancelled']
    ]

    async function getBookingDetail() {
            let response = await BookingDetailApi(id)
            if (response.status>=200 && response.status<300) {
                setFlight(response.data)
    
            }
    
        }
    
    async function handleUpdateApi(event){
        event.preventDefault()
        let response=await FlightUpdateApi(id,flight)
        if(response.status>=200 && response.status<300){
            redirect("/flight-list")
        }
    }
  return (
    <div>
        <form action="" onSubmit={handleUpdateApi}>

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

export default BookingUpdate
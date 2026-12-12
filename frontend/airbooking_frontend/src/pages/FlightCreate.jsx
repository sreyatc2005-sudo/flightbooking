import React, { useState } from 'react'
import { FlightCreateApi } from '../services/api';
import { useNavigate } from 'react-router-dom';

function FlightCreate() {

    var status=[
        ['pending', 'Pending'],
        ['approved', 'Approved'],
        ['rejected', 'Rejected']
    ]

    let redirect=useNavigate()
     const [flight,setFlight]=useState(
        {
            "flight_number": "",
            "airline": "",
            "origin": "",
            "destination": "",
            "departure_time": "",
            "arrival_time": "",
            "price": "",
            "total_seats": 0,
            "available_seats": 0,
            "status":""
        }
     )

     async function handleSubmit(event){
        event.preventDefault()
        console.log(flight);

        let response=await FlightCreateApi(flight)

        if(response.status >=200 && response.status <300){
            console.log(response.data);
            redirect("/flight-list")

            
        }
    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>

            <div>
                <label htmlFor="">enter flight_number</label>
                <input type="text" 
                onChange={(f)=>setFlight({...expense,flight_number:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">airline</label>
                <input type="text" 
                onChange={(f)=>setFlight({...expense,airline:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">destination</label>
                <input type="text" 
                onChange={(f)=>setFlight({...expense,destination:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">departure_time</label>
                <input type="text" 
                
                onChange={(f)=>setFlight({...expense,departure_time:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">arrival_time</label>
                <input type="text" 
                
                onChange={(f)=>setFlight({...expense,arrival_time:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">price</label>
                <input type="text" 
                
                onChange={(f)=>setFlight({...expense,price:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">total_seats</label>
                <input type="text" 
                
                onChange={(f)=>setFlight({...expense,total_seats:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">available_seats</label>
                <input type="text" 
                
                onChange={(f)=>setFlight({...expense,available_seats:f.target.value})}
                />
            </div>

            <div>
                <label htmlFor="">status</label>
                <select
                onChange={(f)=>setFlight({...expense,status:f.target.value})}
                name="" id="">
                    {status.map((s)=>(
                        <option value={s[0]}>{s[1]}</option>

                    ))}
                </select>
            </div>

            <button type='submit'>submit</button>
        </form>
    </div>
  )
}

export default FlightCreate
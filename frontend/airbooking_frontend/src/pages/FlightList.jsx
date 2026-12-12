import React, { useEffect, useState } from 'react'
import { FlightDeleteApi, FlightListApi } from '../services/api'
import { Link } from 'react-router-dom'

function FlightList() {
    const[flight,setFlight]=useState()
    
    useEffect(()=>{getAllFlights()},[])

    async function getAllFlights(){
        let response=await FlightListApi()
        if(response.status>=200 && response.status<300){
            setFlight(response.data)
        }
        else{
            console.log(response);
            
        }
    }

    async function handleDeleteButtonApi(id){
        let response=await FlightDeleteApi(id)
        if(response.status>=200 && response.status<300){
            getAllFlights()
        }
        else{
            console.log(response);
            
        }
    }
  return (
    <div>
        {flight&&flight.map((f)=>(
            <div>
                <p>{f.flight_number}</p>
                <p>{f.airline}</p>
                <p>{f.origin}</p>
                <p>{f.destination}</p>
                <p>{f.departure_time}</p>
                <p>{f.arrival_time}</p>
                <p>{f.price}</p>
                <p>{f.total_seats}</p>
                <p>{f.available_seats}</p>
                <p>{f.status}</p>

                <Link to={`/flight-detail/${f.id}`}>Detail</Link>
                <Link to={`/flight-update/${f.id}`}>Update</Link>
                <button onClick={()=>handleDeleteButtonApi(e.id)}>Delete</button>
                <hr />
            </div>
        ))}

    </div>
  )
}

export default FlightList
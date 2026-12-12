import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FlightDetailApi } from '../services/api'

function FlightDetail() {
    useEffect(()=>{getFlightApi()},[])

    const [flight,setFlight] = useState()

    let { id } = useParams()

    async function getFlightApi(){
        let response=await FlightDetailApi(id)

        if(response.status>=200 && response.status<300){
            setFlight(response.data)
            
        }
    }
  return (
    <div>
        {flight&&(
            <div>
                <p>{flight.flight_number}</p>
                <p>{flight.airline}</p>
                <p>{flight.origin}</p>
                <p>{flight.destination}</p>
                <p>{flight.departure_time}</p>
                <p>{flight.arrival_time}</p>
                <p>{flight.price}</p>
                <p>{flight.total_seats}</p>
                <p>{flight.available_seats}</p>
                <p>{flight.status}</p>
            </div>
        )}
    </div>
  )
}

export default FlightDetail